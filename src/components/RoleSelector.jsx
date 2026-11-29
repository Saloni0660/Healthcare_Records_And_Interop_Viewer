import { useApp, ROLES } from "../context/AppContext.jsx";

export default function RoleSelector() {
  const { role, changeRole } = useApp();
  return (
    <label className="role-select">
      Viewing as
      <select value={role} onChange={(e) => changeRole(e.target.value)}>
        {Object.entries(ROLES).map(([key, r]) => (
          <option key={key} value={key}>{r.label}</option>
        ))}
      </select>
    </label>
  );
}
