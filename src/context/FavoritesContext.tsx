import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { RepoProps } from "../components/RepoItem";

interface FavoritesContextType {
  favorites: RepoProps[];
  addToFavorites: (repo: RepoProps) => void;
  removeFromFavorites: (repoId: number) => void;
  isFavorite: (repoId: number) => boolean;
  toggleFavorite: (repo: RepoProps) => void;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
  isFavorite: () => false,
  toggleFavorite: () => {},
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<RepoProps[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('github-favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Failed to parse favorites:', error);
      }
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('github-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (repo: RepoProps) => {
    setFavorites(prev => {
      if (prev.find(fav => fav.id === repo.id)) return prev;
      return [...prev, repo];
    });
  };

  const removeFromFavorites = (repoId: number) => {
    setFavorites(prev => prev.filter(fav => fav.id !== repoId));
  };

  const isFavorite = (repoId: number) => {
    return favorites.some(fav => fav.id === repoId);
  };

  const toggleFavorite = (repo: RepoProps) => {
    if (isFavorite(repo.id)) {
      removeFromFavorites(repo.id);
    } else {
      addToFavorites(repo);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
