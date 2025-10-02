import { useContext } from "react";
import { SearchHistoryContext } from "../context/Search/SearchHistoryContext";
import type { SearchHistoryContextType } from "../types/context";

export const useSearchHistory = (): SearchHistoryContextType =>
  useContext(SearchHistoryContext);
