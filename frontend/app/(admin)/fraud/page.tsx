"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, AlertCircle, TrendingUp, Search, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Legend } from "recharts";
import { mockFraudData } from "@/lib/mock-data";

export default function FraudPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-green-600" />
            Fraud Detection Center
          </h1>
          <p className="text-sm text-ink-secondary">Real-time analysis of claim patterns and anomaly detection</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-secondary" />
            <input
              type="text"
              placeholder="Search Partner ID..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </div>
          <button className="px-4 py-2 bg-navy text-white rounded-lg text-sm font-medium hover:bg-navy/90 transition-colors">
            Run Manual Audit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-card p-6 border border-slate-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-semibold text-navy">Loss Ratio Anomaly Detection</h2>
            <div className="flex items-center gap-2 text-xs font-medium text-ink-secondary bg-slate-100 px-2 py-1 rounded">
              <TrendingUp className="w-3 h-3" />
              +4% vs Last Month
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockFraudData.riskScores}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="range" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={40}>
                  {mockFraudData.riskScores.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index > 3 ? "#ef4444" : index > 2 ? "#f59e0b" : "#1A3C5E"}
                      fillOpacity={0.8 + (index * 0.05)}
                    />
                  ))}
                </Bar>
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Flagged Claims Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-2xl shadow-card p-6 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">High Risk Claims</p>
              <p className="text-2xl font-bold text-navy">124</p>
              <p className="text-xs text-red-600 font-medium mt-1">+12% from average</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-6 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Info className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Pending Review</p>
              <p className="text-2xl font-bold text-navy">42</p>
              <p className="text-xs text-ink-secondary mt-1">SLA: 4.2 hours remaining</p>
            </div>
          </div>

          <div className="bg-navy rounded-2xl p-6 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <p className="text-sm font-medium opacity-80 mb-1">Fraud Savings (MTD)</p>
            <p className="text-3xl font-bold">₹12.45L</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  className="h-full bg-green-400" 
                />
              </div>
              <span className="text-xs font-bold">75% of Target</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Flagged Partners Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-navy">Claims Under Investigation</h2>
          <button className="text-sm text-navy font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Partner</th>
                <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Zone</th>
                <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Claim Frequency</th>
                <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Risk Score</th>
                <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {mockFraudData.flaggedPartners.map((partner, idx) => (
                  <motion.tr 
                    key={partner.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-navy">
                          {partner.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-navy">{partner.name}</p>
                          <p className="text-xs text-ink-secondary">ID: {partner.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 rounded text-xs font-mono font-medium">{partner.zone}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-navy">{partner.frequency}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${partner.score >= 80 ? "bg-red-500" : "bg-amber-500"}`}
                            style={{ width: `${partner.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-navy">{partner.score}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-xs font-bold text-navy px-3 py-1.5 border border-navy/20 rounded-lg hover:bg-navy hover:text-white transition-all">
                        Audit
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
