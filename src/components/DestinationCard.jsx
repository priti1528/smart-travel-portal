import { Link } from "react-router-dom";
import CardImage from "./CardImage.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function DestinationCard({ destination }) {
  const { id, name, location, shortDescription, price, rating, category, image, emoji, color } = destination;
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(id);

  return (
    <article className="item-card">
      <CardImage src={image} alt={name} emoji={emoji} color={color}>
        <span className="badge">{category}</span>
        <button
          type="button"
          className={saved ? "fav-btn active" : "fav-btn"}
          onClick={() => toggleFavorite(id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          title={saved ? "Remove from favorites" : "Add to favorites"}
        >
          {saved ? "❤️" : "🤍"}
        </button>
      </CardImage>

      <div className="item-body">
        <div className="item-title-row">
          <h3>{name}</h3>
          <span className="rating">⭐ {rating}</span>
        </div>
        <p className="location">📍 {location}</p>
        <p className="item-desc">{shortDescription}</p>

        <div className="item-footer">
          <div>
            <span className="muted">Estimated price</span>
            <p className="price">{formatPrice(price)} <small>/ person</small></p>
          </div>
          <Link to={`/destinations/${id}`} className="btn small">View Details</Link>
        </div>
      </div>
    </article>
  );
}