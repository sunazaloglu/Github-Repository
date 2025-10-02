import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import { ThemeProvider } from "./context/Theme/ThemeContextProvider.tsx";
import { SearchHistoryProvider } from "./context/Search/SearchHistoryContextProvider.tsx";
import { FavoritesProvider } from "./context/Favorites/FavoritesContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <SearchHistoryProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </SearchHistoryProvider>
    </ThemeProvider>
  </StrictMode>
);
