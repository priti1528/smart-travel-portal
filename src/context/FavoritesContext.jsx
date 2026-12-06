import { createContext, useContext, useEffect, useState } from "react";
import { destinations } from "../data/index.js";

const STORAGE_KEY = "favorites";
const FavoritesContext = createContext(null);

// Read saved IDs from localStorage (safe if empty or corrupted)
function loadIds() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(loadIds);

  // Save to localStorage whenever the list changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* storage may be blocked or full; the app still works for this session */
    }
  }, [ids]);

  // Keep other open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setIds(loadIds());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isFavorite = (id) => ids.includes(id);

  const toggleFavorite = (id) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const removeFavorite = (id) => setIds((prev) => prev.filter((x) => x !== id));

  const clearFavorites = () => setIds([]);

  // Only count IDs that still exist in destinations.json
  const count = ids.filter((id) => destinations.some((d) => d.id === id)).length;

  return (
    <FavoritesContext.Provider
      value={{ ids, count, isFavorite, toggleFavorite, removeFavorite, clearFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used inside <FavoritesProvider>");
  return context;
}