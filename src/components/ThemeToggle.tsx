import { Button } from "react-bootstrap";
import { useTheme } from "../hooks/useTheme";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button
      variant={theme === "light" ? "dark" : "light"}
      onClick={toggleTheme}
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </Button>
  );
}

export default ThemeToggle;
