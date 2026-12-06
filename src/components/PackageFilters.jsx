import { priceRanges, durationRanges, sortOptions } from "../utils/filterPackages.js";

export default function PackageFilters({ filters, onChange, onReset }) {
  const update = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <div className="filters">
      <div className="filter-row">
        <label>
          Price
          <select value={filters.price} onChange={update("price")}>
            {priceRanges.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </label>

        <label>
          Duration
          <select value={filters.duration} onChange={update("duration")}>
            {durationRanges.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </label>

        <label>
          Sort by
          <select value={filters.sort} onChange={update("sort")}>
            {sortOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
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