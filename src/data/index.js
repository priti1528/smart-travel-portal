import destinationsData from "./destinations.json";
import packagesData from "./packages.json";

// ---------- Data ----------
export const destinations = destinationsData;
export const packages = packagesData;
export const categories = [...new Set(destinations.map((d) => d.category))].sort();

// ---------- Helpers (pages use these instead of filtering JSON themselves) ----------
export const getDestinationById = (id) =>
  destinations.find((d) => String(d.id) === String(id));

export const getFeaturedDestinations = (limit = 3) =>
  destinations.filter((d) => d.featured).slice(0, limit);

export const getPackagesByDestination = (name) =>
  packages.filter((p) => p.destination === name);

export const getPopularPackages = (limit = 3) => packages.slice(0, limit);
export const getPackageById = (id) =>
  packages.find((p) => String(p.id) === String(id));

export const getDestinationByName = (name) =>
  destinations.find((d) => d.name === name);
// ---------- Development check: warns in the browser console if data is wrong ----------
if (import.meta.env.DEV) {
  const destFields = ["id", "name", "location", "category", "price", "shortDescription",
    "description", "attractions", "bestTime", "budget", "travelInfo"];
  const pkgFields = ["id", "title", "destination", "days", "nights", "price", "includes"];

  const checkDuplicates = (list, label) => {
    const seen = new Set();
    list.forEach((item) => {
      if (seen.has(item.id)) console.warn(`[data] Duplicate ${label} id: ${item.id}`);
      seen.add(item.id);
    });
  };

  checkDuplicates(destinations, "destination");
  checkDuplicates(packages, "package");

  destinations.forEach((d) =>
    destFields.forEach((f) => {
      if (d[f] === undefined) console.warn(`[data] Destination "${d.name || d.id}" is missing "${f}"`);
    })
  );

  packages.forEach((p) => {
    pkgFields.forEach((f) => {
      if (p[f] === undefined) console.warn(`[data] Package "${p.title || p.id}" is missing "${f}"`);
    });
    if (!destinations.some((d) => d.name === p.destination)) {
      console.warn(`[data] Package "${p.title}" uses unknown destination "${p.destination}"`);
    }
  });
}