import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/cards.css";
import "./styles/filters.css";
import "./styles/inquiry.css";
import "./styles/pages.css";
import "./styles/favorites.css";
import "./styles/about-contact.css";
import "./styles/details.css";
import "./styles/responsive.css";
import "./styles/polish.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>
);