import { Filter, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function FilterPanel() {
  const { healthcareData, startDate, setStartDate, endDate, setEndDate, recordType, setRecordType, provider, setProvider, clearFilters } = useApp();
  const providers = [...new Set([
    ...healthcareData.encounters.map((item) => item.provider),
    ...healthcareData.observations.map((item) => item.provider),
    ...healthcareData.medications.map((item) => item.provider),
  ].filter(Boolean))];

  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2"><Filter className="text-teal-700" size={20} /><h3 className="text-lg font-bold text-slate-900">Advanced filters</h3></div>
      <button type="button" onClick={clearFilters} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600"><RotateCcw size={16} /> Reset filters</button>
    </div>
    <p className="mb-5 text-sm text-slate-500">Narrow the synthetic records by date, resource type or provider.</p>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <label className="text-sm font-medium text-slate-600">Start date<input type="date" max={endDate || undefined} value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" /></label>
      <label className="text-sm font-medium text-slate-600">End date<input type="date" min={startDate || undefined} value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" /></label>
      <label className="text-sm font-medium text-slate-600">Record type<select value={recordType} onChange={(e) => setRecordType(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"><option>All</option><option>Encounter</option><option>Observation</option><option>Medication</option></select></label>
      <label className="text-sm font-medium text-slate-600">Care provider<select value={provider} onChange={(e) => setProvider(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"><option>All</option>{providers.map((name) => <option key={name}>{name}</option>)}</select></label>
    </div>
  </section>;
}
