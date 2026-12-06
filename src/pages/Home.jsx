import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  destinations,
  packages,
  categories,
  getFeaturedDestinations,
  getPopularPackages,
} from "../data/index.js";
import DestinationList from "../components/DestinationList.jsx";
import PackageList from "../components/PackageList.jsx";
import { formatPrice } from "../utils/formatPrice.js";

const categoryStyles = {
  Beach: { emoji: "🏖️", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
  Mountain: { emoji: "🏔️", color: "linear-gradient(135deg,#667eea,#764ba2)" },
  Heritage: { emoji: "🏰", color: "linear-gradient(135deg,#f7971e,#ffb347)" },
  City: { emoji: "🏙️", color: "linear-gradient(135deg,#ee9ca7,#c06c84)" },
  Nature: { emoji: "🌿", color: "linear-gradient(135deg,#56ab2f,#a8e063)" },
};
const fallbackStyle = { emoji: "🧭", color: "linear-gradient(135deg,#0b6e99,#38b6a8)" };

const quickLinks = [
  { to: "/destinations", label: "🌍 Destinations" },
  { to: "/packages", label: "🧳 Packages" },
  { to: "/favorites", label: "❤️ Favorites" },
  { to: "/inquiry", label: "📩 Inquiry" },
  { to: "/about", label: "ℹ️ About" },
  { to: "/contact", label: "📞 Contact" },
];

const steps = [
  { icon: "🔎", title: "1. Explore", text: "Search and filter destinations by name, category, region and budget." },
  { icon: "❤️", title: "2. Save", text: "Add the places you love to your favorites and compare them later." },
  { icon: "📩", title: "3. Enquire", text: "Send a travel inquiry for a package or any destination you like." },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const featured = getFeaturedDestinations(3);
  const popularPackages = getPopularPackages(3);

  // ---- Values calculated from local data ----
  const countryCount = new Set(
    destinations.map((d) => d.location.split(",").pop().trim())
  ).size;

  const cheapestPackage = packages.length
    ? packages.reduce((a, b) => (b.price < a.price ? b : a))
    : null;

  const topRated = destinations.length
    ? destinations.reduce((a, b) => (b.rating > a.rating ? b : a))
    : null;

  const summary = [
    { icon: "🌍", number: destinations.length, label: "Destinations" },
    { icon: "🧳", number: packages.length, label: "Tour Packages" },
    { icon: "🗂️", number: categories.length, label: "Categories" },
    { icon: "🌐", number: countryCount, label: "Countries" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/destinations?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">✨ Your next adventure starts here</p>
          <h1>
            Discover Places You'll <span>Love</span>, Plan Trips You'll <span>Remember</span>
          </h1>
          <p className="hero-sub">
            Explore handpicked destinations, compare tour packages and send your travel
            inquiry in minutes.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search destinations (e.g. Goa, Rajasthan)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          {destinations.length > 0 && (
            <div className="hero-chips">
              <span>Popular:</span>
              {destinations.slice(0, 4).map((d) => (
                <Link key={d.id} to={`/destinations?search=${encodeURIComponent(d.name)}`}>
                  {d.name}
                </Link>
              ))}
            </div>
          )}

          <div className="hero-actions">
            <Link to="/destinations" className="btn">Explore Destinations</Link>
            <Link to="/packages" className="btn ghost">View Packages</Link>
          </div>
        </div>
      </section>

      {/* ===== Summary cards ===== */}
            <section className="home-stats">
        {summary.map((s) => (
          <div className="home-stat" key={s.label}>
            <span className="home-stat-icon">{s.icon}</span>
            <h2>{s.number}</h2>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

      {/* ===== Quick navigation ===== */}
      <nav className="quick-nav" aria-label="Main sections">
        {quickLinks.map((l) => (
          <Link key={l.to} to={l.to}>{l.label}</Link>
        ))}
      </nav>

      {/* ===== Category cards ===== */}
      {categories.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link to="/destinations">All destinations →</Link>
          </div>
          <div className="category-grid">
            {categories.map((c) => {
              const style = categoryStyles[c] || fallbackStyle;
              const count = destinations.filter((d) => d.category === c).length;
              return (
                <Link
                  key={c}
                  to={`/destinations?category=${encodeURIComponent(c)}`}
                  className="category-card"
                  style={{ background: style.color }}
                >
                  <span className="category-emoji">{style.emoji}</span>
                  <h3>{c}</h3>
                  <p>{count} {count === 1 ? "destination" : "destinations"}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== Featured destinations ===== */}
      <section className="alt-bg">
        <div className="container section">
          <div className="section-head">
            <h2>Featured Destinations</h2>
            <Link to="/destinations">View all →</Link>
          </div>
          <DestinationList destinations={featured} />
        </div>
      </section>

      {/* ===== Promotional section ===== */}
      <section className="container section">
        <div className="section-head">
          <h2>Special Picks</h2>
        </div>
        <div className="promo-grid">
          {cheapestPackage && (
            <Link to={`/packages/${cheapestPackage.id}`} className="promo promo-green">
              <span className="promo-tag">💰 Best Value</span>
              <h3>{cheapestPackage.title}</h3>
              <p>{cheapestPackage.days} days from {formatPrice(cheapestPackage.price)} per person</p>
              <span className="promo-link">View package →</span>
            </Link>
          )}

          {topRated && (
            <Link to={`/destinations/${topRated.id}`} className="promo promo-orange">
              <span className="promo-tag">⭐ Top Rated</span>
              <h3>{topRated.name}</h3>
              <p>Rated {topRated.rating} / 5 by travelers. {topRated.shortDescription}</p>
              <span className="promo-link">Explore {topRated.name} →</span>
            </Link>
          )}

          <Link to="/inquiry" className="promo promo-blue">
            <span className="promo-tag">🧭 Custom Trip</span>
            <h3>Can't decide where to go?</h3>
            <p>Tell us your dates, group size and budget and we will suggest the best options.</p>
            <span className="promo-link">Send an inquiry →</span>
          </Link>
        </div>
      </section>

      {/* ===== Popular packages ===== */}
      <section className="alt-bg">
        <div className="container section">
          <div className="section-head">
            <h2>Popular Tour Packages</h2>
            <Link to="/packages">View all →</Link>
          </div>
          <PackageList packages={popularPackages} />
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="container section">
        <div className="section-head">
          <h2>How It Works</h2>
        </div>
        <div className="grid">
          {steps.map((s) => (
            <div className="feature" key={s.title}>
              <span className="feature-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Call to action ===== */}
      <section className="cta">
        <h2>Ready to plan your trip?</h2>
        <p>Tell us where you want to go and we'll get back to you.</p>
        <div className="cta-actions">
          <Link to="/inquiry" className="btn">Send an Inquiry</Link>
          <Link to="/favorites" className="btn ghost">My Favorites</Link>
        </div>
      </section>
    </>
  );
}