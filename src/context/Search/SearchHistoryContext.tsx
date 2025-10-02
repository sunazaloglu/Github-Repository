import { createContext } from "react";
import type { SearchHistoryContextType } from "../../types/context";

export const SearchHistoryContext = createContext<SearchHistoryContextType>({
  history: [],
  addToHistory: () => {},
  clearHistory: () => {},
  removeFromHistory: () => {},
});
