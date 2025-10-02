import { useContext } from "react";
import { FavoritesContext } from "../context/Favorites/FavoritesContext";
import type { FavoritesContextType } from "../types/context";

export const useFavorites = (): FavoritesContextType =>
  useContext(FavoritesContext);
