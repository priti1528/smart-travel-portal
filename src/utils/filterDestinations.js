export const budgetRanges = [
  { value: "all", label: "Any budget", min: 0, max: Infinity },
  { value: "low", label: "Up to ₹15,000", min: 0, max: 15000 },
  { value: "mid", label: "₹15,001 – ₹50,000", min: 15001, max: 50000 },
  { value: "high", label: "Above ₹50,000", min: 50001, max: Infinity },
];

// "India" if the location ends with India, otherwise "International"
export function getRegion(destination) {
  return destination.location.trim().endsWith("India") ? "India" : "International";
}

export function filterDestinations(destinations, { search, category, region, budget }) {
  const text = search.trim().toLowerCase();
  const range = budgetRanges.find((b) => b.value === budget) || budgetRanges[0];

  return destinations.filter((d) => {
    const matchesSearch =
      text === "" ||
      d.name.toLowerCase().includes(text) ||
      d.location.toLowerCase().includes(text);

    const matchesCategory = category === "all" || d.category === category;
    const matchesRegion = region === "all" || getRegion(d) === region;
    const matchesBudget = d.price >= range.min && d.price <= range.max;

    return matchesSearch && matchesCategory && matchesRegion && matchesBudget;
  });
}