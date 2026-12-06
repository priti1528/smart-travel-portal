import { Link } from "react-router-dom";
import CardImage from "./CardImage.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function PackageCard({ pkg }) {
  const { id, title, destination, days, nights, price, highlights, image, emoji, color } = pkg;

  return (
    <article className="item-card">
      <CardImage src={image} alt={title} emoji={emoji} color={color}>
        <span className="badge">{days}D / {nights}N</span>
      </CardImage>

      <div className="item-body">
        <h3>{title}</h3>
        <p className="location">📍 {destination} &nbsp;•&nbsp; ⏱️ {days} days</p>

        <ul className="highlight-list">
          {highlights.slice(0, 3).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="item-footer">
          <div>
            <span className="muted">Starting from</span>
            <p className="price">{formatPrice(price)} <small>/ person</small></p>
          </div>
          <div className="card-actions">
            <Link to={`/packages/${id}`} className="btn small outline">Details</Link>
            <Link to={`/inquiry?package=${id}`} className="btn small">Enquire</Link>
          </div>
        </div>
      </div>
    </article>
  );
}