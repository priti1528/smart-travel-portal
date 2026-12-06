import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { destinations, categories } from "../data/index.js";
import DestinationList from "../components/DestinationList.jsx";
import SearchFilters from "../components/SearchFilters.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { filterDestinations } from "../utils/filterDestinations.js";

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  const urlCategory = searchParams.get("category");
  const [category, setCategory] = useState(categories.includes(urlCategory) ? urlCategory : "all");;
  const [region, setRegion] = useState("all");
  const [budget, setBudget] = useState("all");

  const filters = { search, category, region, budget };

  const handleChange = (next) => {
    setCategory(next.category);
    setRegion(next.region);
    setBudget(next.budget);
    setSearchParams(next.search ? { search: next.search } : {}, { replace: true });
  };

  const handleReset = () => handleChange({ search: "", category: "all", region: "all", budget: "all" });

  const results = filterDestinations(destinations, filters);

  return (
    <section className="container section">
      <div className="section-head">
        <h2>Explore Destinations</h2>
        <span className="muted">
          Showing {results.length} of {destinations.length} places
        </span>
      </div>

      {/* No data at all */}
      {destinations.length === 0 ? (
        <DestinationList destinations={[]} />
      ) : (
        <>
          <SearchFilters
            filters={filters}
            categories={categories}
            onChange={handleChange}
            onReset={handleReset}
          />

          {/* Data exists, but nothing matches the filters */}
          {results.length === 0 ? (
            <EmptyState
              icon="🔎"
              title="No destinations match your search"
              message="Try a different name, or change the category, region or budget filters."
              actionLabel="Clear all filters"
              onAction={handleReset}
            />
          ) : (
            <DestinationList destinations={results} />
          )}
        </>
      )}
    </section>
  );
}