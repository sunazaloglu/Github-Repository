import type { RepoProps } from "../components/RepoItem";

export interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export interface FavoritesContextType {
  favorites: RepoProps[];
  addToFavorites: (repo: RepoProps) => void;
  removeFromFavorites: (repoId: number) => void;
  isFavorite: (repoId: number) => boolean;
  toggleFavorite: (repo: RepoProps) => void;
}

export interface SearchHistoryContextType {
  history: string[];
  addToHistory: (username: string) => void;
  clearHistory: () => void;
  removeFromHistory: (username: string) => void;
}
