"use client";

import { motion } from "framer-motion";
import { Users, CreditCard, TrendingDown, AlertTriangle } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart, Legend,
} from "recharts";
import KPICard from "@/components/gridguard/KPICard";
import ZoneHexBadge from "@/components/gridguard/ZoneHexBadge";
import { generateLossRatioData, generatePremiumPayoutData, formatINR } from "@/lib/mock-data";

const lossRatioData = generateLossRatioData(30);
const premiumPayoutData = generatePremiumPayoutData(8);

const ACTIVE_EVENTS = [
  { zone: "B4F2", event: "Rainfall", partners: 234, time: "12 min ago", color: "🔴" },
  { zone: "A2C1", event: "Heat Alert", partners: 89, time: "28 min ago", color: "🟠" },
  { zone: "D7E9", event: "App Outage", partners: 45, time: "1 hr ago", color: "🟡" },
  { zone: "C3F1", event: "AQI Warning", partners: 67, time: "2 hr ago", color: "🟢" },
  { zone: "E5A2", event: "Storm Watch", partners: 112, time: "3 hr ago", color: "🔵" },
];

const RECENT_PAYOUTS = [
  { name: "Rajesh K.", amount: "₹50", zone: "B4F2", time: "2 min ago" },
  { name: "Priya M.", amount: "₹35", zone: "A2C1", time: "5 min ago" },
  { name: "Arjun S.", amount: "₹45", zone: "D7E9", time: "8 min ago" },
  { name: "Divya R.", amount: "₹40", zone: "C3F1", time: "12 min ago" },
  { name: "Karan P.", amount: "₹55", zone: "E5A2", time: "15 min ago" },
];

const sparkline1 = [12, 14, 13, 15, 14, 16, 15, 17, 16, 18];
const sparkline2 = [5, 6, 7, 6, 8, 7, 9, 8, 9, 10];
const sparkline3 = [60, 58, 56, 57, 55, 54, 55, 53, 54, 54];
const sparkline4 = [1, 1, 2, 1, 2, 2, 3, 2, 3, 3];

export default function OverviewPage() {
  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Active Partners"
            value="42,800"
            change="+3.2% ↑"
            changeType="positive"
            icon={Users}
            iconColor="bg-blue-100 text-blue-600"
            sparklineData={sparkline1}
          />
          <KPICard
            title="Payouts Today"
            value="₹8.4L"
            change="+12% ↑"
            changeType="positive"
            icon={CreditCard}
            iconColor="bg-green-100 text-green-600"
            sparklineData={sparkline2}
          />
          <KPICard
            title="Loss Ratio"
            value="54.2%"
            change="-2.1% ↓"
            changeType="negative"
            icon={TrendingDown}
            iconColor="bg-amber-100 text-amber-600"
            sparklineData={sparkline3}
          />
          <KPICard
            title="System Load"
            value="Low"
            change="Stable"
            changeType="positive"
            icon={AlertTriangle}
            iconColor="bg-red-100 text-red-600"
            sparklineData={sparkline4}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-card p-6"
          >
            <h3 className="text-sm font-semibold text-ink-primary mb-4">Loss Ratio Trend (30 Days)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={lossRatioData}>
                <defs>
                  <linearGradient id="colorRatio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1A3C5E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1A3C5E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" hide />
                <YAxis tick={{ fontSize: 10 }} domain={[40, 70]} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
                <Area type="monotone" dataKey="ratio" stroke="#1A3C5E" fillOpacity={1} fill="url(#colorRatio)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-card p-6"
          >
            <h3 className="text-sm font-semibold text-ink-primary mb-4">Premium vs Payouts (8 Weeks)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={premiumPayoutData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => formatINR(value as number)}
                />
                <Legend />
                <Bar dataKey="premium" fill="#1A3C5E" radius={[4, 4, 0, 0]} name="Premium" />
                <Bar dataKey="payouts" fill="#F5A623" radius={[4, 4, 0, 0]} name="Payouts" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Payouts Table */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-ink-primary">Recent Automated Payouts</h3>
            <button className="text-sm text-navy font-semibold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-xs font-bold text-ink-secondary uppercase tracking-wider">
                  <th className="px-6 py-3">Partner</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Zone</th>
                  <th className="px-6 py-3">Time</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {RECENT_PAYOUTS.map((payout, i) => (
                  <tr key={i} className="text-sm">
                    <td className="px-6 py-4 font-medium text-ink-primary">{payout.name}</td>
                    <td className="px-6 py-4 font-bold text-green-600">{payout.amount}</td>
                    <td className="px-6 py-4">
                      <ZoneHexBadge zone={payout.zone} />
                    </td>
                    <td className="px-6 py-4 text-ink-secondary">{payout.time}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Success</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Sidebar - Active Events */}
      <div className="hidden lg:block w-80 space-y-6">
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h3 className="font-semibold text-ink-primary mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Active Climate Events
          </h3>
          <div className="space-y-4">
            {ACTIVE_EVENTS.map((event, i) => (
              <div key={i} className="flex flex-col gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy bg-white px-2 py-1 rounded-lg border border-slate-200">
                    Zone {event.zone}
                  </span>
                  <span className="text-[10px] text-ink-secondary">{event.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium flex items-center gap-1">
                    {event.color} {event.event}
                  </span>
                  <span className="text-xs font-bold text-navy">{event.partners} partners</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 text-sm font-bold text-navy border border-navy/10 rounded-xl hover:bg-slate-50 transition-colors">
            Open Event Map
          </button>
        </div>

        <div className="bg-navy rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          <h3 className="font-bold relative z-10">Smart Audits</h3>
          <p className="text-xs opacity-70 mt-1 mb-4 relative z-10">We&apos;ve flagged 12 anomalies requiring manual review today.</p>
          <button className="px-4 py-2 bg-white text-navy text-xs font-bold rounded-lg relative z-10">
            Start Review
          </button>
        </div>
      </div>
    </div>
  );
}
