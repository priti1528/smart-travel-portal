import { Link, useParams } from "react-router-dom";
import { destinations, getDestinationById, getPackagesByDestination } from "../data/index.js";
import CardImage from "../components/CardImage.jsx";
import PackageList from "../components/PackageList.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import { getRegion } from "../utils/filterDestinations.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
const budgetLabels = {
  stay: "🏨 Stay",
  food: "🍽️ Food",
  transport: "🚗 Transport",
  activities: "🎟️ Activities",
};

const infoLabels = [
  ["idealDuration", "⏱️ Ideal duration"],
  ["nearestAirport", "✈️ Nearest airport"],
  ["nearestRailway", "🚆 Nearest railway"],
  ["languages", "🗣️ Languages"],
  ["currency", "💱 Currency"],
  ["gettingAround", "🚌 Getting around"],
];

export default function DestinationDetails() {
  const { id } = useParams();
    const { isFavorite, toggleFavorite } = useFavorites();
    const destination = getDestinationById(id);

  // Invalid ID, e.g. /destinations/999 or /destinations/abc
  if (!destination) {
    return (
      <section className="container section page-placeholder">
        <h1>Destination not found</h1>
        <p>We could not find a destination with ID "{id}".</p>
        <Link to="/destinations" className="btn">Back to Destinations</Link>
      </section>
    );
  }

  const {
    name, location, category, rating, price, shortDescription, description,
    attractions, bestTime, budget, travelInfo, image, emoji, color,
  } = destination;

  const budgetTotal = Object.values(budget).reduce((sum, v) => sum + v, 0);
    const relatedPackages = getPackagesByDestination(name);
  // Previous / next destination for easy browsing
  const index = destinations.findIndex((d) => d.id === destination.id);
  const prev = destinations[(index - 1 + destinations.length) % destinations.length];
  const next = destinations[(index + 1) % destinations.length];

  return (
    <section className="container section">
      <Link to="/destinations" className="back-link">← Back to Destinations</Link>

      {/* Top: image + summary */}
      <div className="details-grid">
        <div className="details-media">
          <CardImage src={image} alt={name} emoji={emoji} color={color}>
            <span className="badge">{category}</span>
          </CardImage>
        </div>

        <div className="details-info">
          <h1>{name}</h1>
          <p className="location">📍 {location} &nbsp;•&nbsp; ⭐ {rating}</p>
          <p className="details-desc">{shortDescription}</p>

          <div className="price-box">
            <span className="muted">Estimated price</span>
            <p className="price">{formatPrice(price)} <small>/ person</small></p>
          </div>

          <ul className="facts">
            <li><span>Category</span> {category}</li>
            <li><span>Region</span> {getRegion(destination)}</li>
            <li><span>Best time</span> {bestTime.months}</li>
          </ul>

          <div className="details-actions">
                        <button
              type="button"
              className={isFavorite(destination.id) ? "btn fav-toggle saved" : "btn fav-toggle"}
              onClick={() => toggleFavorite(destination.id)}
            >
              {isFavorite(destination.id) ? "❤️ Saved to Favorites" : "🤍 Add to Favorites"}
            </button>
            <Link to={`/inquiry?destination=${encodeURIComponent(name)}`} className="btn">Send Inquiry</Link>
            <Link to="/packages" className="btn grey">View Packages</Link>
          
          </div>
        </div>
      </div>

      {/* About */}
      <div className="detail-block">
        <h2>About {name}</h2>
        <p>{description}</p>
      </div>

      {/* Attractions */}
      <div className="detail-block">
        <h2>Top Attractions</h2>
        <div className="attraction-grid">
          {attractions.map((a, i) => (
            <div className="attraction" key={a.name}>
              <span className="attraction-no">{i + 1}</span>
              <div>
                <h4>{a.name}</h4>
                <p>{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best time */}
      <div className="detail-block">
        <h2>Best Time to Visit</h2>
        <div className="best-time">
          <div>
            <span className="muted">Months</span>
            <p className="big">📅 {bestTime.months}</p>
          </div>
          <div>
            <span className="muted">Season</span>
            <p className="big">🌤️ {bestTime.season}</p>
          </div>
        </div>
        <p className="tip">💡 {bestTime.tip}</p>
      </div>

      {/* Budget */}
      <div className="detail-block">
        <h2>Estimated Budget</h2>
        <p className="muted">Approximate cost per person for a typical trip, excluding flights to the destination.</p>
        <div className="budget-list">
          {Object.entries(budget).map(([key, value]) => (
            <div className="budget-row" key={key}>
              <div className="budget-top">
                <span>{budgetLabels[key]}</span>
                <strong>{formatPrice(value)}</strong>
              </div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${(value / budgetTotal) * 100}%` }} />
              </div>
            </div>
          ))}
          <div className="budget-total">
            <span>Total estimated budget</span>
            <strong>{formatPrice(budgetTotal)}</strong>
          </div>
        </div>
      </div>

      {/* Travel information */}
      <div className="detail-block">
        <h2>Travel Information</h2>
        <div className="info-grid">
          {infoLabels.map(([key, label]) => (
            <div className="info-item" key={key}>
              <span className="muted">{label}</span>
              <p>{travelInfo[key]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Packages */}
      <div className="section-head related-head">
        <h2>Packages for {name}</h2>
      </div>
            <PackageList
        packages={relatedPackages}
        emptyTitle="No packages yet"
        emptyMessage={`No packages are available for ${name} yet. Send an inquiry and we will help you plan one.`}
      />

      {/* Prev / Next */}
      <div className="prev-next">
        <Link to={`/destinations/${prev.id}`}>← {prev.name}</Link>
        <Link to={`/destinations/${next.id}`}>{next.name} →</Link>
      </div>
    </section>
  );
}