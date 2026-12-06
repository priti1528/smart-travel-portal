import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/favorites", label: "Favorites" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/inquiry", label: "Inquiry" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useFavorites();

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          ✈️ Smart<span>Travel</span>
        </Link>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav id="main-nav" className={open ? "nav open" : "nav"}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={() => setOpen(false)}
            >
              {l.label}
              {l.to === "/favorites" && count > 0 && <span className="nav-badge">{count}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}