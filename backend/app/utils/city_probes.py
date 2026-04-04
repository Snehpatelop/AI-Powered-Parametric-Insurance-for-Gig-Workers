"""
GridGuard AI — City Probe Coordinates
Provides hyper-local lat/lng probe points per city for event polling.
"""

from typing import Tuple


CityProbePoint = Tuple[float, float]


CITY_PROBE_POINTS: dict[str, list[CityProbePoint]] = {
    "bengaluru": [
        (12.9716, 77.5946),  # city center
        (12.9352, 77.6245),  # Koramangala
        (12.9698, 77.7499),  # Whitefield
        (13.0358, 77.5970),  # Hebbal
        (12.9056, 77.4820),  # Kengeri
    ],
    "mumbai": [
        (19.0760, 72.8777),  # city center
        (19.0544, 72.8406),  # Bandra
        (19.1136, 72.8697),  # Andheri
        (19.2183, 72.9781),  # Thane
        (18.9894, 73.1175),  # Panvel
    ],
    "chennai": [
        (13.0827, 80.2707),  # city center
        (13.0405, 80.2337),  # T Nagar
        (13.1143, 80.1548),  # Ambattur
        (12.9007, 80.2279),  # Sholinganallur
        (13.2140, 80.3203),  # Ennore
    ],
    "delhi": [
        (28.6139, 77.2090),  # city center
        (28.5677, 77.2433),  # Lajpat Nagar
        (28.5921, 77.0460),  # Dwarka
        (28.5355, 77.3910),  # Noida
        (28.6692, 77.4538),  # Ghaziabad
    ],
    "hyderabad": [
        (17.3850, 78.4867),  # city center
        (17.4401, 78.3489),  # Gachibowli
        (17.4948, 78.3996),  # Kukatpally
        (17.3457, 78.5522),  # LB Nagar
        (17.5288, 78.2668),  # Patancheru
    ],
    "pune": [
        (18.5204, 73.8567),  # city center
        (18.5590, 73.7868),  # Baner
        (18.5679, 73.9143),  # Viman Nagar
        (18.6298, 73.7997),  # Pimpri
        (18.5793, 73.9890),  # Wagholi
    ],
    "kolkata": [
        (22.5726, 88.3639),  # city center
        (22.5867, 88.4170),  # Salt Lake
        (22.5958, 88.2636),  # Howrah
        (22.6225, 88.4500),  # Rajarhat
        (22.7600, 88.3700),  # Barrackpore
    ],
}


def get_city_probe_points(city: str) -> list[CityProbePoint]:
    """Return probe points for a city key."""
    return CITY_PROBE_POINTS.get((city or "").strip().lower(), [])


def get_supported_cities() -> list[str]:
    """Return sorted city keys with configured probe points."""
    return sorted(CITY_PROBE_POINTS.keys())
