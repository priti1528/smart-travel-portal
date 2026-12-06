import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <h3>✈️ SmartTravel</h3>
          <p>Discover destinations, compare tour packages and plan your next trip.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/inquiry">Inquiry</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>📍 Pune, Maharashtra, India</p>
          <p>✉️ hello@smarttravel.example</p>
          <p>📞 +91 00000 00000</p>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Smart Travel & Tourism Portal. All rights reserved.</div>
    </footer>
  );
}