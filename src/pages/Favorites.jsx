import { destinations } from "../data/index.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Favorites() {
  const { ids, removeFavorite, clearFavorites } = useFavorites();

  // Keep the order in which the user saved them; skip IDs that no longer exist
  const favorites = ids
    .map((id) => destinations.find((d) => d.id === id))
    .filter(Boolean);

  const handleClearAll = () => {
    if (window.confirm("Remove all destinations from your favorites?")) {
      clearFavorites();
    }
  };

  return (
    <section className="container section">
      <div className="section-head">
        <h2>My Favorites</h2>
        <div className="head-actions">
          <span className="muted">{favorites.length} saved</span>
          {favorites.length > 0 && (
            <button type="button" className="clear-btn" onClick={handleClearAll}>
              Clear all
            </button>
          )}
        </div>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon="❤️"
          title="No favorites yet"
          message="Tap the heart on any destination to save it here."
          actionLabel="Browse Destinations"
          actionTo="/destinations"
        />
      ) : (
        <div className="grid">
          {favorites.map((d) => (
            <div className="fav-item" key={d.id}>
              <DestinationCard destination={d} />
              <button type="button" className="remove-btn" onClick={() => removeFavorite(d.id)}>
                Remove from favorites
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}