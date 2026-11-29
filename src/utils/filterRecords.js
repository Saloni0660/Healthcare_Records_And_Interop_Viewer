export function filterRecords(records, search, type, provider, startDate, endDate) {
  const normalizedSearch = (search || "").trim().toLowerCase();

  return records.filter((item) => {
    const searchableText = [
      item.title,
      item.name,
      item.type,
      item.description,
      item.provider,
      item.value,
      item.unit,
      item.dosage,
      item.status,
      item.date,
    ].filter(Boolean).join(" ").toLowerCase();

    const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);
    const normalizedType = item.type === "MedicationRequest" ? "Medication" : item.type;
    const matchesType = type === "All" || normalizedType === type || item.name === type;
    const matchesProvider = provider === "All" || item.provider === provider;
    const matchesStart = !startDate || item.date >= startDate;
    const matchesEnd = !endDate || item.date <= endDate;

    return matchesSearch && matchesType && matchesProvider && matchesStart && matchesEnd;
  });
}