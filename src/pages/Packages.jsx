import { useState } from "react";
import { packages } from "../data/index.js";
import PackageList from "../components/PackageList.jsx";
import PackageFilters from "../components/PackageFilters.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { filterAndSortPackages } from "../utils/filterPackages.js";

const defaultFilters = { price: "all", duration: "all", sort: "default" };

export default function Packages() {
  const [filters, setFilters] = useState(defaultFilters);

  const handleReset = () => setFilters(defaultFilters);
  const results = filterAndSortPackages(packages, filters);

  return (
    <section className="container section">
      <div className="section-head">
        <h2>Tour Packages</h2>
        <span className="muted">
          Showing {results.length} of {packages.length} packages
        </span>
      </div>

      {packages.length === 0 ? (
        <PackageList packages={[]} />
      ) : (
        <>
          <PackageFilters filters={filters} onChange={setFilters} onReset={handleReset} />

          {results.length === 0 ? (
            <EmptyState
              icon="🧳"
              title="No packages match your filters"
              message="Try a different price range or trip duration."
              actionLabel="Clear all filters"
              onAction={handleReset}
            />
          ) : (
            <PackageList packages={results} />
          )}
        </>
      )}
    </section>
  );
}