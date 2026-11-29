// Owner: Sachin
import { useApp } from "../context/AppContext.jsx";

export default function Dashboard() {
  const { data, role } = useApp();
  const { patient, vitals, conditions, medications } = data;
  const age = new Date().getFullYear() - new Date(patient.dob).getFullYear();

  return (
    <section>
      <h1>{patient.name}</h1>
      <p className="muted">
        {age} yrs &middot; {patient.gender} &middot; Blood group {patient.bloodGroup} &middot; {patient.city}
      </p>

      <div className="vitals">
        <Vital label="Blood pressure" value={vitals.bp} unit="mmHg" />
        <Vital label="Heart rate" value={vitals.heartRate} unit="bpm" />
        <Vital label="Temperature" value={vitals.temp} unit="°F" />
        <Vital label="SpO2" value={vitals.spo2} unit="%" />
        <Vital label="Weight" value={vitals.weight} unit="kg" />
      </div>

      <div className="two-col">
        <div className="panel">
          <h2>Conditions</h2>
          <ul className="plain">
            {conditions.map((c) => (
              <li key={c.id}>
                <strong>{c.name}</strong>
                <span className="muted"> ICD-10 {c.code} &middot; since {c.since}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel">
          <h2>Medications</h2>
          <ul className="plain">
            {medications.map((m) => (
              <li key={m.id}>
                <strong>{m.name}</strong>
                <span className="muted"> {m.dose}, {m.frequency}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {role === "admin" && (
        <p className="muted">Admin view: open Interoperability to inspect how records are exchanged.</p>
      )}
    </section>
  );
}

function Vital({ label, value, unit }) {
  return (
    <div className="vital">
      <div className="vital-value">{value}</div>
      <div className="muted">{label} ({unit})</div>
    </div>
  );
}
