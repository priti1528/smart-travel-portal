import DestinationCard from "./DestinationCard.jsx";
import EmptyState from "./EmptyState.jsx";

export default function DestinationList({
  destinations,
  emptyTitle = "No destinations available",
  emptyMessage = "Please check back soon for new places.",
}) {
  if (!destinations || destinations.length === 0) {
    return <EmptyState icon="🧭" title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className="grid">
      {destinations.map((d) => (
        <DestinationCard key={d.id} destination={d} />
      ))}
    </div>
  );
}