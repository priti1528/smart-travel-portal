import { Link } from "react-router-dom";
import { destinations, packages, categories } from "../data/index.js";

const values = [
  { icon: "🎯", title: "Our Mission", text: "To make trip planning simple, transparent and enjoyable for every traveler." },
  { icon: "🤝", title: "Trusted Service", text: "Clear prices, honest descriptions and quick replies to every inquiry." },
  { icon: "🌱", title: "Responsible Travel", text: "We encourage travel that respects local culture, people and nature." },
  { icon: "💡", title: "Smart Planning", text: "Search, filter and compare places and packages in one easy portal." },
];

const reasons = [
  { icon: "🔎", title: "Easy Discovery", text: "Search by name or location and filter by category, region and budget." },
  { icon: "🧳", title: "Clear Packages", text: "Every package lists its price, duration, highlights and day-by-day plan." },
  { icon: "❤️", title: "Save Favorites", text: "Shortlist the places you love and come back to them later." },
  { icon: "📩", title: "Simple Inquiry", text: "Send one short form and tell us what kind of trip you want." },
];

const team = [
  { emoji: "👩‍💼", name: "Aarohi Sharma", role: "Founder & Travel Planner" },
  { emoji: "🧑‍💻", name: "Rohan Patil", role: "Web Developer" },
  { emoji: "🧭", name: "Meera Kulkarni", role: "Destination Expert" },
  { emoji: "🎧", name: "Kabir Singh", role: "Customer Support" },
];

export default function About() {
  const stats = [
    { icon: "🌍", number: destinations.length, label: "Destinations" },
    { icon: "🧳", number: packages.length, label: "Tour Packages" },
    { icon: "🗂️", number: categories.length, label: "Categories" },
    { icon: "⭐", number: "4.6", label: "Average Rating" },
  ];

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="ab-hero">
        <div className="ab-hero-inner">
          <span className="ab-pill">About Us</span>
          <h1>We Help You Travel <span>Smarter</span></h1>
          <p>Smart Travel is a simple place to discover destinations, compare tour packages and plan your next journey.</p>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="ab-stats">
        {stats.map((s) => (
          <div className="ab-stat" key={s.label}>
            <span className="ab-stat-icon">{s.icon}</span>
            <h2>{s.number}</h2>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

      {/* ===== Our story ===== */}
      <section className="container section">
        <div className="ab-story">
          <div className="ab-story-img">
            <img
              src="https://loremflickr.com/700/500/travel,adventure?lock=41"
              alt="Travelers exploring a destination"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <span className="ab-story-emoji">🌄</span>
          </div>

          <div className="ab-story-text">
            <span className="ab-label">Our Story</span>
            <h2>Travel planning should feel exciting, not stressful</h2>
            <p>
              Smart Travel & Tourism Portal brings destinations, tour packages and travel
              inquiries together in one clean website. You can explore places, check the best
              time to visit, see an estimated budget and send a request in a few clicks.
            </p>
            <p>
              This project is a frontend application built with React and React Router. All
              destination and package information comes from local data files.
            </p>
            <ul className="ab-ticks">
              <li>Handpicked places across India and abroad</li>
              <li>Budget, season and travel tips for each destination</li>
              <li>Packages with day-by-day plans</li>
            </ul>
            <Link to="/destinations" className="btn">Explore Destinations</Link>
          </div>
        </div>
      </section>

      {/* ===== Values ===== */}
      <section className="ab-soft">
        <div className="container section">
          <div className="ab-center">
            <span className="ab-label">What We Believe</span>
            <h2 className="ab-title">Our Values</h2>
          </div>
          <div className="ab-grid four">
            {values.map((v) => (
              <div className="ab-card" key={v.title}>
                <span className="ab-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Why choose us ===== */}
      <section className="container section">
        <div className="ab-center">
          <span className="ab-label">Why Smart Travel</span>
          <h2 className="ab-title">Everything You Need in One Place</h2>
        </div>
        <div className="ab-grid four">
          {reasons.map((r, i) => (
            <div className="ab-reason" key={r.title}>
              <span className="ab-number">{i + 1}</span>
              <span className="ab-icon small">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Team ===== */}
      <section className="ab-soft">
        <div className="container section">
          <div className="ab-center">
            <span className="ab-label">Meet The Team</span>
            <h2 className="ab-title">The People Behind Smart Travel</h2>
            <p className="ab-note">Sample team members for this demo project.</p>
          </div>
          <div className="ab-grid four">
            {team.map((m) => (
              <div className="ab-member" key={m.name}>
                <div className="ab-avatar">{m.emoji}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta">
        <h2>Let's plan your next trip</h2>
        <p>Tell us your travel plans and we will help you.</p>
        <div className="cta-actions">
          <Link to="/inquiry" className="btn">Send an Inquiry</Link>
          <Link to="/contact" className="btn ghost">Contact Us</Link>
        </div>
      </section>
    </>
  );
}