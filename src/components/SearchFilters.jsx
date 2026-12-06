import { budgetRanges } from "../utils/filterDestinations.js";

export default function SearchFilters({ filters, categories, onChange, onReset }) {
  const update = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <div className="filters">
      <input
        type="text"
        className="filter-search"
        placeholder="🔍 Search by name or location (e.g. Goa, Rajasthan)"
        value={filters.search}
        onChange={update("search")}
      />

      <div className="filter-row">
        <label>
          Category
          <select value={filters.category} onChange={update("category")}>
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Region
          <select value={filters.region} onChange={update("region")}>
            <option value="all">All regions</option>
            <option value="India">India</option>
            <option value="International">International</option>
          </select>
        </label>

        <label>
          Budget (per person)
          <select value={filters.budget} onChange={update("budget")}>
            {budgetRanges.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </label>

        <button type="button" className="btn small reset-btn" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}