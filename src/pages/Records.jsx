import { FileText, FlaskConical, Pill, Stethoscope } from "lucide-react";
import { useApp } from "../context/AppContext";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import { filterRecords } from "../utils/filterRecords";

const icons = {
  Encounter: Stethoscope,
  Observation: FlaskConical,
  MedicationRequest: Pill,
};

function toRecords(data) {
  return [
    ...data.encounters.map((item) => ({
      ...item,
      type: "Encounter",
      name: item.type,
      title: item.type,
      description: item.provider || "Care team",
      status: "Completed",
    })),
    ...data.observations.map((item) => ({
      ...item,
      type: "Observation",
      name: item.type,
      title: item.type,
      description: `${item.value ?? ""} ${item.unit ?? ""}`.trim(),
      provider: item.provider || "Not specified",
      status: "Recorded",
    })),
    ...data.medications.map((item) => ({
      ...item,
      type: "MedicationRequest",
      title: item.name,
      description: item.dosage,
      provider: item.provider || "Not specified",
      status: item.status || "Listed",
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export default function Records() {
  const { healthcareData, searchTerm, recordType, provider, startDate, endDate } = useApp();
  const records = filterRecords(
    toRecords(healthcareData),
    searchTerm,
    recordType,
    provider,
    startDate,
    endDate
  );

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Clinical workspace</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Patient Records</h1>
        <p className="mt-2 text-slate-500">Browse synthetic visits, observations and medication records.</p>
      </header>
      <SearchBar />
      <FilterPanel />
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Record results</h2>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">{records.length} records</span>
      </div>
      {records.length ? (
        <div className="grid gap-4">
          {records.map((record) => {
            const Icon = icons[record.type] || FileText;
            return (
              <article key={`${record.type}-${record.id}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon size={22} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{record.title}</h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{record.type}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{record.description}</p>
                    <p className="mt-2 text-xs text-slate-400">Provider: {record.provider || "Not specified"}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-sm font-medium text-slate-700">{record.date}</p>
                    <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{record.status}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FileText className="mx-auto text-slate-400" size={32} />
          <h3 className="mt-3 font-semibold text-slate-800">No matching records</h3>
          <p className="mt-1 text-sm text-slate-500">Try another search term or reset the filters.</p>
        </div>
      )}
    </div>
  );
}
