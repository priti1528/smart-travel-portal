import PackageCard from "./PackageCard.jsx";
import EmptyState from "./EmptyState.jsx";

export default function PackageList({
  packages,
  emptyTitle = "No packages available",
  emptyMessage = "New tour packages will be added soon.",
}) {
  if (!packages || packages.length === 0) {
    return <EmptyState icon="🧳" title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className="grid">
      {packages.map((p) => (
        <PackageCard key={p.id} pkg={p} />
      ))}
    </div>
  );
}