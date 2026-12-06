export const priceRanges = [
  { value: "all", label: "Any price", min: 0, max: Infinity },
  { value: "low", label: "Up to ₹15,000", min: 0, max: 15000 },
  { value: "mid", label: "₹15,001 – ₹25,000", min: 15001, max: 25000 },
  { value: "high", label: "Above ₹25,000", min: 25001, max: Infinity },
];

export const durationRanges = [
  { value: "all", label: "Any duration", min: 0, max: Infinity },
  { value: "short", label: "Up to 4 days", min: 0, max: 4 },
  { value: "medium", label: "5 – 6 days", min: 5, max: 6 },
  { value: "long", label: "7+ days", min: 7, max: Infinity },
];

export const sortOptions = [
  { value: "default", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function filterAndSortPackages(packages, { price, duration, sort }) {
  const priceRange = priceRanges.find((r) => r.value === price) || priceRanges[0];
  const durationRange = durationRanges.find((r) => r.value === duration) || durationRanges[0];

  const result = packages.filter(
    (p) =>
      p.price >= priceRange.min && p.price <= priceRange.max &&
      p.days >= durationRange.min && p.days <= durationRange.max
  );

  // result is a new array, so sorting does not change the original data
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);

  return result;
}