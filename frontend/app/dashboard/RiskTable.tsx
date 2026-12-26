"use client";
import { useState, useEffect } from "react";

type Customer = {
  id: string; tenure: number; monthly: number; contract: string;
  score: number; risk: string; offer: string; priority: string;
};

export default function RiskTable() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/customers?limit=100")
      .then((res) => {
        if (!res.ok) throw new Error(`Customer data request failed with status ${res.status}.`);
        return res.json();
      })
      .then((data: Customer[]) => setCustomers(data))
      .catch((caughtError: unknown) => {
        setError(caughtError instanceof Error ? caughtError.message : "Unable to load customer risk data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = (filter === "ALL" ? customers : customers.filter(c => c.risk === filter)).slice(0, 20);

  return (
    <div className="bg-white text-gray-900 rounded-2xl p-5 shadow mb-10 overflow-x-auto">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h3 className="font-bold text-lg">At-Risk Customers - CRM Priorities</h3>
        <div className="flex gap-2">
          {["ALL","HIGH","MEDIUM","LOW"].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-full text-sm ${filter===f ? "bg-gray-900 text-white" : "bg-gray-100"}`}>{f}</button>
          ))}
        </div>
      </div>
      <table className="w-full text-sm">
        <thead><tr className="text-left text-gray-500 border-b"><th className="py-2">Customer</th><th>Tenure</th><th>Monthly Charges</th><th>Contract</th><th>Churn Score</th><th>Risk</th><th>Suggested Offer</th><th>Priority</th></tr></thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={8} className="py-8 text-center text-gray-500">Loading customer risk data...</td></tr>
          ) : error ? (
            <tr><td colSpan={8} className="py-8 text-center text-red-600">{error}</td></tr>
          ) : filtered.length === 0 ? (
            <tr><td colSpan={8} className="py-8 text-center text-gray-500">No customers match this risk filter.</td></tr>
          ) : filtered.map(c => (
            <tr key={c.id} className="border-b">
              <td className="py-3 font-medium">{c.id}</td><td>{c.tenure} months</td><td>${c.monthly}</td><td>{c.contract}</td>
              <td className="font-bold">{c.score}%</td>
              <td><span className={`px-2 py-1 rounded-full text-xs font-bold ${c.risk==="HIGH" ? "bg-red-100 text-red-700" : c.risk==="MEDIUM" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{c.risk}</span></td>
              <td>{c.offer}</td><td>{c.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-600 mt-3">Insight: CRM teams should contact customers marked URGENT today. Prioritize by risk, not table order.</p>
    </div>
  );
}