"use client";
import { useState } from "react";
import Overview from "./Overview";
import RiskTable from "./RiskTable";

type PredictionResult = {
  churn_probability: number;
  risk: string;
  offer: string;
  reason: string;
  priority: string;
};

type CustomerProfile = {
  gender: number;
  SeniorCitizen: number;
  Partner: number;
  Dependents: number;
  tenure: number;
  PhoneService: number;
  MultipleLines: number;
  InternetService: number;
  OnlineSecurity: number;
  OnlineBackup: number;
  DeviceProtection: number;
  TechSupport: number;
  StreamingTV: number;
  StreamingMovies: number;
  Contract: number;
  PaperlessBilling: number;
  PaymentMethod: number;
  MonthlyCharges: number;
};

const initialProfile: CustomerProfile = {
  gender: 0,
  SeniorCitizen: 0,
  Partner: 0,
  Dependents: 0,
  tenure: 12,
  PhoneService: 1,
  MultipleLines: 2,
  InternetService: 1,
  OnlineSecurity: 0,
  OnlineBackup: 0,
  DeviceProtection: 0,
  TechSupport: 0,
  StreamingTV: 0,
  StreamingMovies: 0,
  Contract: 0,
  PaperlessBilling: 1,
  PaymentMethod: 2,
  MonthlyCharges: 70,
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

function isPredictionResult(value: unknown): value is PredictionResult {
  if (!value || typeof value !== "object") return false;
  const result = value as Record<string, unknown>;
  return typeof result.churn_probability === "number"
    && Number.isFinite(result.churn_probability)
    && result.churn_probability >= 0
    && result.churn_probability <= 1
    && ["HIGH", "MEDIUM", "LOW"].includes(String(result.risk))
    && typeof result.offer === "string"
    && typeof result.reason === "string"
    && typeof result.priority === "string";
}

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  options: [number, string][];
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>{optionLabel}</option>
        ))}
      </select>
    </div>
  );
}

export default function Dashboard() {
  const [profile, setProfile] = useState<CustomerProfile>(initialProfile);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateProfile<K extends keyof CustomerProfile>(field: K, value: CustomerProfile[K]) {
    setProfile((current) => {
      if (field === "InternetService") {
        if (value === 2) {
          return {
            ...current,
            InternetService: value,
            OnlineSecurity: 1,
            OnlineBackup: 1,
            DeviceProtection: 1,
            TechSupport: 1,
            StreamingTV: 1,
            StreamingMovies: 1,
          };
        }
        if (current.InternetService === 2) {
          return {
            ...current,
            InternetService: value,
            OnlineSecurity: 0,
            OnlineBackup: 0,
            DeviceProtection: 0,
            TechSupport: 0,
            StreamingTV: 0,
            StreamingMovies: 0,
          };
        }
      }

      if (field === "PhoneService") {
        if (value === 0) return { ...current, PhoneService: value, MultipleLines: 1 };
        if (current.PhoneService === 0) return { ...current, PhoneService: value, MultipleLines: 0 };
      }

      return { ...current, [field]: value };
    });
  }

  async function handlePredict() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profile,
          TotalCharges: profile.tenure * profile.MonthlyCharges,
        }),
      });
      const data: unknown = await res.json();
      if (!res.ok) {
        const detail = data && typeof data === "object" && "detail" in data
          ? (data as { detail: unknown }).detail
          : null;
        throw new Error(typeof detail === "string" ? detail : `The prediction server responded with status ${res.status}.`);
      }
      if (!isPredictionResult(data)) {
        throw new Error("The prediction server returned an invalid response.");
      }
      setResult(data);
    } catch (caughtError) {
      setError(caughtError instanceof TypeError
        ? "Unable to connect to the prediction server. Check the API URL and make sure the backend is running."
        : caughtError instanceof Error
          ? caughtError.message
          : "An error occurred while processing the prediction.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f4f7fb] px-4 py-5 text-slate-900 sm:px-6 lg:px-8 lg:py-7">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,.12)]" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Customer Intelligence</p>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[32px]">Churn Dashboard</h1>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 shadow-sm">
            Live customer insights
          </span>
        </header>

        <Overview />
        <RiskTable />

        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.07)]">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">Prediction Studio</p>
            <div className="mt-1 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Churn Risk Simulation</h2>
                <p className="mt-0.5 text-sm text-slate-500">Adjust the customer profile, then generate a prediction.</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-5 p-5 sm:p-6">
              <section className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <h3 className="text-sm font-bold text-slate-900">Key Factors</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <SelectField id="contract" label="Contract Type" value={profile.Contract} options={[[0, "Month-to-month"], [1, "1 Year"], [2, "2 Years"]]} onChange={(value) => updateProfile("Contract", value)} />
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label htmlFor="tenure" className="text-sm font-semibold text-slate-700">Subscription Length</label>
                      <span className="min-w-24 rounded-lg bg-white px-3 py-1 text-center text-sm font-bold text-slate-800">{profile.tenure} months</span>
                    </div>
                    <input id="tenure" type="range" min="1" max="72" value={profile.tenure}
                      onChange={(e) => updateProfile("tenure", Number(e.target.value))}
                      className="h-2 w-full cursor-pointer accent-indigo-600" />
                    <div className="mt-2 flex justify-between text-xs text-slate-400"><span>1 month</span><span>72 months</span></div>
                  </div>
                  <SelectField id="internetService" label="Internet Service" value={profile.InternetService} options={[[0, "DSL"], [1, "Fiber optic"], [2, "No internet service"]]} onChange={(value) => updateProfile("InternetService", value)} />
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label htmlFor="monthly" className="text-sm font-semibold text-slate-700">Monthly Charges (USD)</label>
                      <span className="min-w-24 rounded-lg bg-white px-3 py-1 text-center text-sm font-bold text-slate-800">${profile.MonthlyCharges.toFixed(2)}</span>
                    </div>
                    <input id="monthly" type="range" min="20" max="120" value={profile.MonthlyCharges}
                      onChange={(e) => updateProfile("MonthlyCharges", Number(e.target.value))}
                      className="h-2 w-full cursor-pointer accent-indigo-600" />
                    <div className="mt-2 flex justify-between text-xs text-slate-400"><span>$20</span><span>$120</span></div>
                  </div>
                </div>
              </section>

              <details className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/70">
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 focus-visible:outline-2 focus-visible:outline-indigo-600">
                  <span className="text-sm font-bold text-slate-900">Additional Services</span>
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    6 attributes
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180">
                      <path fillRule="evenodd" d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                  </span>
                </summary>
                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 p-4 sm:grid-cols-2">
                  <SelectField id="onlineSecurity" label="Online Security" value={profile.OnlineSecurity} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("OnlineSecurity", value)} />
                  <SelectField id="onlineBackup" label="Online Backup" value={profile.OnlineBackup} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("OnlineBackup", value)} />
                  <SelectField id="deviceProtection" label="Device Protection" value={profile.DeviceProtection} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("DeviceProtection", value)} />
                  <SelectField id="techSupport" label="Technical Support" value={profile.TechSupport} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("TechSupport", value)} />
                  <SelectField id="streamingTv" label="TV Streaming" value={profile.StreamingTV} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("StreamingTV", value)} />
                  <SelectField id="streamingMovies" label="Movie Streaming" value={profile.StreamingMovies} options={profile.InternetService === 2 ? [[1, "No internet service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("StreamingMovies", value)} />
                </div>
              </details>

              <details className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/70">
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 focus-visible:outline-2 focus-visible:outline-indigo-600">
                  <span className="text-sm font-bold text-slate-900">Customer Profile</span>
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    8 attributes
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180">
                      <path fillRule="evenodd" d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                  </span>
                </summary>
                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 p-4 sm:grid-cols-2">
                  <SelectField id="gender" label="Gender" value={profile.gender} options={[[0, "Perempuan"], [1, "Laki-laki"]]} onChange={(value) => updateProfile("gender", value)} />
                  <SelectField id="seniorCitizen" label="Senior Citizen" value={profile.SeniorCitizen} options={[[0, "No"], [1, "Yes"]]} onChange={(value) => updateProfile("SeniorCitizen", value)} />
                  <SelectField id="partner" label="Partner" value={profile.Partner} options={[[0, "No"], [1, "Yes"]]} onChange={(value) => updateProfile("Partner", value)} />
                  <SelectField id="dependents" label="Dependents" value={profile.Dependents} options={[[0, "No"], [1, "Yes"]]} onChange={(value) => updateProfile("Dependents", value)} />
                  <SelectField id="phoneService" label="Phone Service" value={profile.PhoneService} options={[[0, "No"], [1, "Yes"]]} onChange={(value) => updateProfile("PhoneService", value)} />
                  <SelectField id="paymentMethod" label="Payment Method" value={profile.PaymentMethod} options={[[0, "Automatic bank transfer"], [1, "Automatic credit card"], [2, "Electronic check"], [3, "Mailed check"]]} onChange={(value) => updateProfile("PaymentMethod", value)} />
                  <SelectField id="multipleLines" label="Multiple Lines" value={profile.MultipleLines} options={profile.PhoneService === 0 ? [[1, "No phone service"]] : [[0, "No"], [2, "Yes"]]} onChange={(value) => updateProfile("MultipleLines", value)} />
                  <SelectField id="paperlessBilling" label="Paperless Billing" value={profile.PaperlessBilling} options={[[0, "No"], [1, "Yes"]]} onChange={(value) => updateProfile("PaperlessBilling", value)} />
                </div>
              </details>

              <p className="text-xs leading-5 text-slate-500">Total charges are calculated automatically from subscription length × monthly charges. Complete the customer details above for a more accurate prediction.</p>

              <button onClick={handlePredict} disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(79,70,229,.22)] transition hover:bg-indigo-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M18.36 5.64l-2.12 2.12M7.76 16.24l-2.12 2.12"/></svg>
                {loading ? "Generating..." : "Generate Prediction"}
              </button>
            </div>

            <div className="flex min-h-72 items-center border-t border-slate-100 bg-slate-50/70 p-5 sm:p-7 lg:border-l lg:border-t-0">
              {!result && !error && (
                <div className="mx-auto max-w-xs text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7"><path d="M3 3v18h18"/><path d="m7 16 4-4 3 3 5-7"/></svg>
                  </div>
                  <p className="mt-4 font-semibold text-slate-800">Your prediction will appear here</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Adjust the parameters and run the simulation.</p>
                </div>
              )}

              {error && (
                <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">{error}</div>
              )}

              {result && (
                <div className="w-full space-y-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Churn Probability</p>
                      <p className="mt-1 text-4xl font-bold text-slate-950">{(result.churn_probability * 100).toFixed(1)}%</p>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-sm font-bold ${
                      result.risk === "HIGH" ? "bg-red-100 text-red-700" :
                      result.risk === "MEDIUM" ? "bg-amber-100 text-amber-700" :
                      "bg-emerald-100 text-emerald-700"}`}>{result.risk}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full ${
                      result.risk === "HIGH" ? "bg-red-500" :
                      result.risk === "MEDIUM" ? "bg-amber-500" : "bg-emerald-500"
                      }`} style={{ width: `${Math.max(0, Math.min(100, result.churn_probability * 100))}%` }} />
                  </div>
                  <div className="rounded-2xl border border-indigo-100 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Retention Recommendation</p>
                    <p className="mt-2 font-bold text-slate-900">{result.offer}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{result.reason}</p>
                  </div>
                  <p className={`text-sm font-semibold ${
                    result.risk === "HIGH" ? "text-red-600" :
                    result.risk === "MEDIUM" ? "text-amber-600" : "text-emerald-600"
                    }`}>{result.priority}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}