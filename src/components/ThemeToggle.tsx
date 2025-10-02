import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Button } from "react-bootstrap";

function ThemeToggle() {
  // bizim bu olusturdugumuz state i  baska bir yerde kullanmamizi sagliyor
  const { theme, toggleTheme } = useContext(ThemeContext);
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
