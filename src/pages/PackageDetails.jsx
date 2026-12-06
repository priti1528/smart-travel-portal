import { Link, useParams } from "react-router-dom";
import { packages, getPackageById, getDestinationByName } from "../data/index.js";
import CardImage from "../components/CardImage.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function PackageDetails() {
  const { id } = useParams();
  const pkg = getPackageById(id);

  // Invalid ID, e.g. /packages/999
  if (!pkg) {
    return (
      <section className="container section page-placeholder">
        <h1>Package not found</h1>
        <p>We could not find a package with ID "{id}".</p>
        <Link to="/packages" className="btn">Back to Packages</Link>
      </section>
    );
  }

  const { title, destination, days, nights, price, highlights, includes, itinerary, image, emoji, color } = pkg;
  const destinationData = getDestinationByName(destination);

  const index = packages.findIndex((p) => p.id === pkg.id);
  const prev = packages[(index - 1 + packages.length) % packages.length];
  const next = packages[(index + 1) % packages.length];

  return (
    <section className="container section">
      <Link to="/packages" className="back-link">← Back to Packages</Link>

      <div className="details-grid">
        <div className="details-media">
          <CardImage src={image} alt={title} emoji={emoji} color={color}>
            <span className="badge">{days}D / {nights}N</span>
          </CardImage>
        </div>

        <div className="details-info">
          <h1>{title}</h1>
          <p className="location">📍 {destination} &nbsp;•&nbsp; ⏱️ {days} days, {nights} nights</p>

          <div className="price-box">
            <span className="muted">Starting from</span>
            <p className="price">{formatPrice(price)} <small>/ person</small></p>
          </div>

          <ul className="facts">
            <li><span>Destination</span> {destination}</li>
            <li><span>Duration</span> {days} days / {nights} nights</li>
            <li><span>Price</span> {formatPrice(price)} per person</li>
          </ul>

          <div className="details-actions">
            <Link to={`/inquiry?package=${pkg.id}`} className="btn">Enquire Now</Link>
            {destinationData && (
              <Link to={`/destinations/${destinationData.id}`} className="btn grey">About {destination}</Link>
            )}
          </div>
        </div>
      </div>

      <div className="detail-block">
        <h2>Package Highlights</h2>
        <ul className="check-list">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="detail-block">
        <h2>What's Included</h2>
        <ul className="tags big-tags">
          {includes.map((item) => (
            <li key={item}>✔ {item}</li>
          ))}
        </ul>
      </div>

      <div className="detail-block">
        <h2>Day-by-Day Itinerary</h2>
        <div className="timeline">
          {itinerary.map((text, i) => (
            <div className="timeline-item" key={i}>
              <span className="timeline-day">Day {i + 1}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="prev-next">
        <Link to={`/packages/${prev.id}`}>← {prev.title}</Link>
        <Link to={`/packages/${next.id}`}>{next.title} →</Link>
      </div>
    </section>
  );
}