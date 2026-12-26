"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const contractData = [
  { name: "Month-to-month", churn: 42.7 },
  { name: "1 Year", churn: 11.3 },
  { name: "2 Years", churn: 2.8 },
];

const tenureData = [
  { name: "0-12 months", churn: 47.4 },
  { name: "13-24 months", churn: 28.7 },
  { name: "25-48 months", churn: 20.4 },
  { name: "49+ months", churn: 9.5 },
];

export default function Overview() {
  return (
    <section className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Total Customers</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight text-slate-950">7,043</p>
          <p className="mt-2 text-xs font-medium text-emerald-600">Active customer records</p>
        </div>

        <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-white to-red-50/70 p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Churn Rate</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-red-600" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M3 3v18h18"/><path d="m7 16 4-4 3 3 5-7"/></svg>
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight text-red-600">26,5%</p>
          <p className="mt-2 text-xs font-medium text-slate-500">Requires immediate attention</p>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/70 p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">High Risk</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight text-orange-600">1,421</p>
          <p className="mt-2 text-xs font-medium text-slate-500">20.2% of all customers</p>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/70 p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Revenue at Risk</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h2"/></svg>
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight text-slate-950">Rp 98M</p>
          <p className="mt-2 text-xs font-medium text-slate-500">Potential monthly revenue</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900">Churn by Contract</h3>
              <p className="mt-1 text-sm text-slate-500">Percentage of customers who leave</p>
            </div>
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">Contract</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={contractData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f7" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} unit="%" />
              <Tooltip cursor={{ fill: "#fef2f2" }} formatter={(value) => [`${value}%`, "Churn"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 10px 30px rgba(15,23,42,.08)" }} />
              <Bar dataKey="churn" fill="#ef4444" radius={[7,7,2,2]} maxBarSize={58} />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm leading-6 text-slate-600"><span className="font-semibold text-red-700">Insight:</span> Month-to-month customers churn 15× more often than customers on two-year contracts.</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900">Churn by Subscription Length</h3>
              <p className="mt-1 text-sm text-slate-500">Risk by customer tenure</p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Tenure</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tenureData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f7" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} unit="%" />
              <Tooltip cursor={{ fill: "#eef2ff" }} formatter={(value) => [`${value}%`, "Churn"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 10px 30px rgba(15,23,42,.08)" }} />
              <Bar dataKey="churn" fill="#6366f1" radius={[7,7,2,2]} maxBarSize={58} />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-3 rounded-xl bg-indigo-50 px-4 py-3 text-sm leading-6 text-slate-600"><span className="font-semibold text-indigo-700">Insight:</span> The first year is the riskiest—nearly half of new customers may leave.</p>
        </div>
      </div>
    </section>
  );
}