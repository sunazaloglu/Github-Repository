import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

interface SearchHistoryContextType {
  history: string[];
  addToHistory: (username: string) => void;
  clearHistory: () => void;
  removeFromHistory: (username: string) => void;
}

const SearchHistoryContext = createContext<SearchHistoryContextType>({
  history: [],
  addToHistory: () => {},
  clearHistory: () => {},
  removeFromHistory: () => {},
});

export function SearchHistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<string[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('github-search-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to parse search history:', error);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('github-search-history', JSON.stringify(history));
  }, [history]);

  const addToHistory = useCallback((username: string) => {
    if (!username || !username.trim()) return; // Don't add empty usernames
    
    setHistory(prev => {
      // Remove if already exists and add to beginning
      const filtered = prev.filter(item => item !== username);
      return [username, ...filtered].slice(0, 10); // Keep only last 10 searches
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const removeFromHistory = useCallback((username: string) => {
    setHistory(prev => prev.filter(item => item !== username));
  }, []);

  return (
    <SearchHistoryContext.Provider value={{ history, addToHistory, clearHistory, removeFromHistory }}>
      {children}
    </SearchHistoryContext.Provider>
  );
}

export const useSearchHistory = () => useContext(SearchHistoryContext);
