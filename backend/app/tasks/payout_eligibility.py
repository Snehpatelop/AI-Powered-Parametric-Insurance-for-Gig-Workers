"""
GridGuard AI — Payout Eligibility Task
Triggered ad hoc when workability drops below 0.40
"""

import asyncio
import json
from datetime import datetime, timedelta

import h3
from app.tasks.celery_app import app


MIN_TRIGGER_SEVERITY = 0.30
MAX_ZONE_DISTANCE = 1
MAX_ELIGIBLE_WORKABILITY_SCORE = 0.72
PAYOUT_COOLDOWN_HOURS = 6


@app.task(name="app.tasks.payout_eligibility.check_payout_eligibility")
def check_payout_eligibility(h3_cell: str, event_id: str):
    """Check which partners are eligible for payout in disrupted zone."""
    asyncio.run(_check_eligibility(h3_cell, event_id))


def _is_demo_source(source_api: str | None) -> bool:
    source = (source_api or "").strip().lower()
    return source.startswith("manual")


def _neighbor_weight(distance: int) -> float:
    if distance <= 0:
        return 1.0
    if distance == 1:
        return 0.6
    return 0.0


async def _is_partner_in_cooldown(partner_id: str, event_type: str, h3_cell: str) -> bool:
    from app.models.payout import Payout
    from app.models.grid_event import GridEvent

    cooldown_since = datetime.utcnow() - timedelta(hours=PAYOUT_COOLDOWN_HOURS)
    recent_payouts = await Payout.find(
        Payout.partner_id == partner_id,
        Payout.status == "paid",
        Payout.created_at >= cooldown_since,
    ).to_list()

    if not recent_payouts:
        return False

    for payout in recent_payouts:
        related_event = await GridEvent.get(payout.grid_event_id)
        if related_event is None or related_event.event_type != event_type:
            continue

        try:
            distance = h3.grid_distance(h3_cell, related_event.h3_cell)
        except Exception:
            continue

        if distance <= MAX_ZONE_DISTANCE:
            return True

    return False


async def _compute_partner_workability_score(partner_h3: str, city: str) -> float:
    from app.models.grid_event import GridEvent
    from app.services.workability import workability_service

    active_events = await GridEvent.find(
        GridEvent.city == city,
        GridEvent.resolved_at == None,  # noqa: E711
    ).to_list()

    weighted_events: list[dict] = []
    for event in active_events:
        if _is_demo_source(event.source_api):
            continue

        try:
            distance = h3.grid_distance(partner_h3, event.h3_cell)
        except Exception:
            continue

        weight = _neighbor_weight(distance)
        if weight <= 0:
            continue

        weighted_events.append({
            "event_type": event.event_type,
            "severity": float(event.severity) * weight,
            "raw_value": float(event.raw_value) * weight,
            "source_api": event.source_api,
        })

    return workability_service.calculate_score(weighted_events)


async def _check_eligibility(h3_cell: str, event_id: str):
    from pymongo import AsyncMongoClient
    from beanie import init_beanie
    import redis.asyncio as aioredis

    from app.config import settings
    from app.database import DOCUMENT_MODELS
    from app.models.grid_event import GridEvent
    from app.models.partner import Partner
    from app.models.policy import Policy
    from app.services.payout_engine import payout_engine

    client = AsyncMongoClient(settings.MONGODB_URL)
    await init_beanie(
        database=client[settings.MONGODB_DB_NAME],
        document_models=DOCUMENT_MODELS,
    )

    trigger_event = await GridEvent.get(event_id)
    if trigger_event is None:
        print(f"⚠️  Payout eligibility skipped: event not found ({event_id})")
        client.close()
        return

    trigger_severity = float(trigger_event.severity or 0.0)
    if trigger_severity < MIN_TRIGGER_SEVERITY:
        print(
            "ℹ️  Payout eligibility skipped: "
            f"severity {trigger_severity:.2f} below threshold {MIN_TRIGGER_SEVERITY:.2f}"
        )
        client.close()
        return

    neighbors = h3.grid_disk(h3_cell, MAX_ZONE_DISTANCE)
    all_cells = list(neighbors | {h3_cell})

    today = datetime.utcnow().strftime("%Y-%m-%d")
    partners = await Partner.find(
        {"primary_zone_h3": {"$in": all_cells}},
        Partner.is_active == True,  # noqa: E712
    ).to_list()

    triggered = 0
    skipped: dict[str, int] = {
        "no_active_policy": 0,
        "out_of_zone": 0,
        "workability_not_low_enough": 0,
        "cooldown": 0,
        "not_paid": 0,
    }

    for partner in partners:
        partner_zone = (partner.primary_zone_h3 or "").strip()
        if not partner_zone:
            skipped["out_of_zone"] += 1
            continue

        try:
            distance = h3.grid_distance(partner_zone, h3_cell)
        except Exception:
            skipped["out_of_zone"] += 1
            continue

        if distance > MAX_ZONE_DISTANCE:
            skipped["out_of_zone"] += 1
            continue

        active_policy = await Policy.find_one(
            Policy.partner_id == partner.id,
            Policy.status == "active",
            Policy.week_start <= today,
            Policy.week_end >= today,
        )
        if not active_policy:
            skipped["no_active_policy"] += 1
            continue

        in_cooldown = await _is_partner_in_cooldown(
            partner_id=partner.id,
            event_type=trigger_event.event_type,
            h3_cell=h3_cell,
        )
        if in_cooldown:
            skipped["cooldown"] += 1
            continue

        partner_score = await _compute_partner_workability_score(partner_zone, trigger_event.city)
        if partner_score > MAX_ELIGIBLE_WORKABILITY_SCORE:
            skipped["workability_not_low_enough"] += 1
            continue

        duration_hours = round(0.5 + (trigger_severity * 1.0), 2)
        duration_hours = max(0.5, min(duration_hours, 1.5))

        result = await payout_engine.trigger_payout(partner.id, event_id, duration_hours)
        if result.get("status") == "paid":
            triggered += 1
        else:
            skipped["not_paid"] += 1

    try:
        r = aioredis.from_url(settings.REDIS_URL, decode_responses=True)
        await r.publish("ws:admin:feed", json.dumps({
            "type": "payout_batch_completed",
            "h3_cell": h3_cell,
            "event_id": event_id,
            "partners_triggered": triggered,
            "total_eligible": len(partners),
            "skipped": skipped,
            "timestamp": datetime.utcnow().isoformat(),
        }))
        await r.aclose()
    except Exception:
        pass

    print(
        "✅ Payout eligibility: "
        f"{triggered}/{len(partners)} triggered for {h3_cell} "
        f"(skipped={skipped})"
    )
    client.close()
