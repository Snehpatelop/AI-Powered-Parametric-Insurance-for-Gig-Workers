// "use client";

// import { motion } from "framer-motion";
// import { Users, Building2, MapPin, Search, Plus, Filter, UserPlus } from "lucide-react";
// import { mockPartners, topZonesData } from "@/lib/mock-data";

// export default function PartnersPage() {
//   return (
//     <div className="max-w-6xl mx-auto space-y-6">
//       {/* Header / Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
//         >
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
//               <Users className="w-6 h-6" />
//             </div>
//             <div>
//               <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Total Partners</p>
//               <p className="text-2xl font-bold text-navy">42,842</p>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
//         >
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
//               <Building2 className="w-6 h-6" />
//             </div>
//             <div>
//               <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Active Fleets</p>
//               <p className="text-2xl font-bold text-navy">124</p>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
//         >
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center text-navy">
//               <MapPin className="w-6 h-6" />
//             </div>
//             <div>
//               <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Zones Covered</p>
//               <p className="text-2xl font-bold text-navy">892</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Main Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Partners Table */}
//         <div className="lg:col-span-2 space-y-4">
//           <div className="flex items-center justify-between">
//             <h2 className="text-lg font-bold text-navy">Service Partners</h2>
//             <div className="flex items-center gap-2">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-secondary" />
//                 <input 
//                   type="text"
//                   placeholder="Search name, phone..."
//                   className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/10 w-64"
//                 />
//               </div>
//               <button className="p-2 bg-white border border-slate-200 rounded-lg text-ink-secondary hover:bg-slate-50">
//                 <Filter className="w-4 h-4" />
//               </button>
//               <button className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg text-sm font-medium hover:bg-navy/90 transition-colors">
//                 <Plus className="w-4 h-4" />
//                 Add Partner
//               </button>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full text-left border-collapse">
//                 <thead>
//                   <tr className="bg-slate-50">
//                     <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Name/Contact</th>
//                     <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Status</th>
//                     <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Join Date</th>
//                     <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Metrics</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {mockPartners.map((partner) => (
//                     <motion.tr 
//                       key={partner.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       className="hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-navy">
//                             {partner.name.split(" ").map(n => n[0]).join("")}
//                           </div>
//                           <div>
//                             <p className="text-sm font-bold text-navy">{partner.name}</p>
//                             <p className="text-xs text-ink-secondary">{partner.phone}</p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
//                           partner.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
//                         }`}>
//                           {partner.status}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4">
//                         <p className="text-xs text-ink-secondary font-medium">{partner.joined}</p>
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="flex flex-col gap-1">
//                           <div className="flex items-center justify-between text-[10px]">
//                             <span className="text-ink-secondary">Trust Score</span>
//                             <span className="font-bold text-navy">{partner.trustScore}%</span>
//                           </div>
//                           <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden">
//                             <div 
//                               className="h-full bg-navy rounded-full"
//                               style={{ width: `${partner.trustScore}%` }}
//                             />
//                           </div>
//                         </div>
//                       </td>
//                     </motion.tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//             <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
//               <span className="text-xs text-ink-secondary">Showing 10 of 42,842 partners</span>
//               <div className="flex gap-2">
//                 <button className="px-3 py-1 text-xs border border-slate-200 rounded-md hover:bg-slate-50">Prev</button>
//                 <button className="px-3 py-1 text-xs border border-slate-200 rounded-md bg-navy text-white">Next</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Sidebar - Hot Zones */}
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-2xl shadow-card border border-slate-100">
//             <h3 className="font-bold text-navy mb-4">Top Growth Zones</h3>
//             <div className="space-y-4">
//               {topZonesData.map((zone) => (
//                 <div key={zone.zone} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
//                   <div className="flex items-center gap-3">
//                     <span className="text-xs font-mono font-bold bg-white px-2 py-1 rounded border border-slate-200 uppercase">
//                       {zone.zone}
//                     </span>
//                     <div>
//                       <p className="text-xs font-bold text-navy">{zone.count.toLocaleString()} Partners</p>
//                       <p className="text-[10px] text-ink-secondary uppercase tracking-tighter">Avg Risk: Low</p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs font-bold text-green-600">+{zone.growth}%</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button className="w-full mt-4 py-3 text-sm font-bold text-navy border border-navy/10 rounded-xl hover:bg-slate-50">
//               View Growth Analytics
//             </button>
//           </div>

//           <div className="bg-orange-500 rounded-2xl p-6 text-white relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-2xl" />
//             <div className="relative z-10">
//               <UserPlus className="w-8 h-8 mb-4" />
//               <h3 className="font-bold text-lg">Partner Onboarding</h3>
//               <p className="text-sm opacity-90 mb-6">Automate your KYC process for sub-fleets with our API integration.</p>
//               <button className="w-full py-3 bg-white text-orange-600 rounded-xl text-sm font-bold shadow-lg">
//                 Documentation
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { motion } from "framer-motion";
import { Users, Building2, MapPin, Search, Plus, Filter, UserPlus } from "lucide-react";
import { mockPartners, topZonesData } from "@/lib/mock-data";

export default function PartnersPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header / Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Total Partners</p>
              <p className="text-2xl font-bold text-navy">42,842</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Active Fleets</p>
              <p className="text-2xl font-bold text-navy">124</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-card border border-slate-100"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center text-navy">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-secondary uppercase tracking-wider">Zones Covered</p>
              <p className="text-2xl font-bold text-navy">892</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Partners Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy">Service Partners</h2>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-secondary" />
                <input
                  type="text"
                  placeholder="Search name, phone..."
                  className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/10 w-64"
                />
              </div>
              <button className="p-2 bg-white border border-slate-200 rounded-lg text-ink-secondary hover:bg-slate-50">
                <Filter className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg text-sm font-medium hover:bg-navy/90 transition-colors">
                <Plus className="w-4 h-4" />
                Add Partner
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Name/Contact</th>
                    <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Join Date</th>
                    <th className="px-6 py-3 text-xs font-bold text-ink-secondary uppercase tracking-wider">Metrics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mockPartners.slice(0, 10).map((partner) => (
                    <motion.tr
                      key={partner.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-navy">
                            {partner.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-navy">{partner.name}</p>
                            <p className="text-xs text-ink-secondary">{partner.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            partner.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {partner.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs text-ink-secondary font-medium">{partner.joined}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-ink-secondary">Trust Score</span>
                            <span className="font-bold text-navy">{partner.trustScore}%</span>
                          </div>
                          <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-navy rounded-full"
                              style={{ width: `${partner.trustScore}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-ink-secondary">Showing 10 of 42,842 partners</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs border border-slate-200 rounded-md hover:bg-slate-50">Prev</button>
                <button className="px-3 py-1 text-xs border border-slate-200 rounded-md bg-navy text-white">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Hot Zones */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-card border border-slate-100">
            <h3 className="font-bold text-navy mb-4">Top Growth Zones</h3>
            <div className="space-y-4">
              {topZonesData.map((zone) => (
                <div key={zone.zone} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold bg-white px-2 py-1 rounded border border-slate-200 uppercase">
                      {zone.zone}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-navy">{zone.count.toLocaleString()} Partners</p>
                      <p className="text-[10px] text-ink-secondary uppercase tracking-tighter">Avg Risk: Low</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-green-600">+{zone.growth}%</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 text-sm font-bold text-navy border border-navy/10 rounded-xl hover:bg-slate-50">
              View Growth Analytics
            </button>
          </div>

          <div className="bg-orange-500 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-2xl" />
            <div className="relative z-10">
              <UserPlus className="w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg">Partner Onboarding</h3>
              <p className="text-sm opacity-90 mb-6">
                Automate your KYC process for sub-fleets with our API integration.
              </p>
              <button className="w-full py-3 bg-white text-orange-600 rounded-xl text-sm font-bold shadow-lg">
                Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}