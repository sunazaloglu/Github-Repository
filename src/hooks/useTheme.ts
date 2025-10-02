import { useContext } from "react";
import { ThemeContext } from "../context/Theme/ThemeContext";
import type { ThemeContextType } from "../types/context";

export const useTheme = (): ThemeContextType => useContext(ThemeContext);
