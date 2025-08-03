import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";

import type { ReactNode } from "react";

interface SidebarProps {
  navLinks: { title: string; path: string; icon: ReactNode }[];
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isSidebarOpen: boolean) => void;
  dark: boolean;
}

const Sidebar = ({
  navLinks,
  isSidebarOpen,
  setIsSidebarOpen,
  dark,
}: SidebarProps) => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme, setTheme } = themeContext;

  const classes = getThemeClasses(theme);

  return (
    <div
      className={`  ${!dark && "md:hidden"} ${classes.sidebarMenu} ${
        isSidebarOpen ? "left-0" : "left-[-300px]"
      }`}
    >
      {navLinks.map((link) => (
        <Link
          className={classes.sidebarLinks}
          key={link.title}
          to={link.path}
          onClick={() => setIsSidebarOpen(false)}
        >
          <span>{link.icon}</span>
          <span>{link.title}</span>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;
