import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";

const MainLayout = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme, setTheme } = themeContext;

  const classes = getThemeClasses(theme);
  return (
    <div className={classes.bodyContainer}>
      <Header />

      <Outlet />
    </div>
  );
};

export default MainLayout;
