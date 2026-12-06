# ✈️ Smart Travel & Tourism Portal

A responsive, **frontend-only** travel website built with **React**. Users can explore destinations, browse tour packages, search and filter, save favorites and send a travel inquiry.

🔗 **Live demo:** [your Vercel link]
📂 **Source code:** [your GitHub repository link]

> **Note:** This project has **no backend and no database**. All destination and package data comes from local JSON files, and favorites are stored in the browser's `localStorage`. The inquiry and contact forms are validated on the frontend only and **do not send data anywhere**.

![Home page](./screenshots/home.png)

---

## ✨ Features

### Destinations
- Browse destinations as responsive cards (image, location, description, estimated price, rating)
- Search by **name or location**
- Filter by **category**, **region** (India / International) and **budget**
- Friendly "no results" message with a *Clear all filters* button
- Detailed page for each destination: description, top attractions, best time to visit, estimated budget breakdown and travel information
- Invalid destination IDs show a "not found" page

### Tour Packages
- Package cards with name, destination, duration, highlights and price
- Filter by **price range** and **trip duration**
- **Sort by price** (low to high, high to low)
- Package details page with highlights, inclusions and a day-by-day itinerary

### Favorites
- Add or remove a destination from favorites using the heart button
- Favorites are saved in **localStorage** and persist after a refresh
- Favorites page with remove, *Clear all* and an empty state
- Live favorites count badge in the navigation bar
- Stays in sync across browser tabs

### Forms
- **Travel Inquiry form:** name, email, destination, travel date, number of travelers and message
- **Contact form** with subject selection
- Required-field and email-format validation, inline error messages, an error summary banner and a success message
- Package and destination are pre-filled when you click *Enquire* or *Send Inquiry*

### UI / UX
- Fully responsive for desktop, tablet and mobile, with a mobile hamburger menu
- Hover and keyboard focus states, a "Skip to content" link and reduced-motion support
- Image fallback (emoji and color) if an image fails to load
- Home page with a hero search, summary cards calculated from the data, category cards and promo sections
- About and Contact pages with an FAQ section
- Custom 404 page

---

## 🛠️ Technologies

| Area | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Routing | React Router v6 |
| State | React Hooks, Context API |
| Storage | Browser `localStorage` |
| Data | Local JSON files |
| Styling | Plain CSS (CSS variables, Grid, Flexbox, media queries) |
| Language | JavaScript (ES6+), HTML5 |

---

## 📸 Screenshots

| Destinations | Destination Details |
|---|---|
| ![Destinations](./screenshots/destinations.png) | ![Destination details](./screenshots/destination-details.png) |

| Packages | Package Details |
|---|---|
| ![Packages](./screenshots/packages.png) | ![Package details](./screenshots/package-details.png) |

| Favorites | Inquiry Form (validation) |
|---|---|
| ![Favorites](./screenshots/favorites.png) | ![Inquiry validation](./screenshots/inquiry-validation.png) |

| Inquiry Success | About |
|---|---|
| ![Inquiry success](./screenshots/inquiry-success.png) | ![About](./screenshots/about.png) |

| Contact | Mobile Home | Mobile Menu |
|---|---|---|
| ![Contact](./screenshots/contact.png) | ![Mobile home](./screenshots/mobile-home.png) | ![Mobile menu](./screenshots/mobile-menu.png) |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) version 18 or higher (check with `node -v`)
- npm (comes with Node.js)
- Git (optional, for cloning)

### Installation and run

```bash
# 1. Clone the repository
git clone https://github.com/[YOUR_USERNAME]/smart-travel-portal.git

# 2. Go into the project folder
cd smart-travel-portal

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Other commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |

---

## 📁 Project Structure

```
smart-travel-portal/
├── public/
├── screenshots/            # README images
├── src/
│   ├── components/         # Header, Footer, DestinationCard, PackageCard,
│   │                       # DestinationList, PackageList, SearchFilters,
│   │                       # PackageFilters, EmptyState, CardImage, ScrollToTop
│   ├── context/            # FavoritesContext (localStorage)
│   ├── data/               # destinations.json, packages.json, index.js
│   ├── pages/              # Home, Destinations, DestinationDetails, Packages,
│   │                       # PackageDetails, Favorites, Inquiry, About,
│   │                       # Contact, NotFound
│   ├── styles/             # CSS files
│   ├── utils/              # filters, validation, price formatting
│   ├── App.jsx             # Routes
│   └── main.jsx            # App entry point
├── index.html
├── package.json
└── vite.config.js
```

### Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/destinations` | Destination list with search and filters |
| `/destinations/:id` | Destination details |
| `/packages` | Package list with filters and sorting |
| `/packages/:id` | Package details |
| `/favorites` | Saved destinations |
| `/inquiry` | Travel inquiry form |
| `/about` | About |
| `/contact` | Contact |
| `*` | 404 page |

---

## ➕ Adding New Destinations or Packages

All content lives in `src/data/`. Add a new object to `destinations.json` or `packages.json` using a **unique `id`**. No code changes are needed, because the pages, filters, dropdowns and summary cards update automatically. For packages, the `"destination"` value must exactly match a destination's `"name"`.

---

## ⚠️ Project Notes and Limitations

- **No backend or database.** All data is read from local JSON files.
- **Forms are frontend-only.** Validation works, but submitted data is not stored or sent anywhere.
- **Favorites** are stored per browser in `localStorage`, so clearing browser data removes them.
- Destination and package images are loaded from the internet by keyword (`loremflickr.com`) and may not exactly match the place. If an image fails, an emoji fallback is shown.
- Prices, budgets and travel notes are **sample data for demonstration** and are not real quotes. The team names, phone number and email on the About and Contact pages are placeholders.

---

## 🔮 Future Improvements

- Backend with **Spring Boot** and **PostgreSQL** (REST API)
- Save inquiries and favorites per user, with login
- Real booking and availability calendar
- Image upload and an admin panel for managing destinations

---

## 👩‍💻 Author

**Priti Sonawane**
MCA Graduate | Java Full Stack Developer

🔗 [LinkedIn](linkedin.com/in/priti-sonawane-303306342) • 💻 [GitHub](https://github.com/priti1528)