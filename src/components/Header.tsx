import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";
import Sidebar from "./Sidebar";
import type { Theme } from "../utils/types";

import { FaChevronDown, FaUser } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { FaHome } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FiBox } from "react-icons/fi";

const navLinks = [
  { title: "Home", path: "/", icon: <FaHome className=" h-5 w-5" /> },
  { title: "About", path: "/about", icon: <FaUser className=" h-5 w-5" /> },
  {
    title: "Contact",
    path: "/contact",
    icon: <IoIosMail className=" h-5 w-5" />,
  },
  {
    title: "Products",
    path: "/products",
    icon: <FiBox className=" h-5 w-5" />,
  },
];

const Header = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme, setTheme } = themeContext;

  const [isOpenDropdown, setIsOpenDropdown] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(
    theme === "dark" ? true : false
  );

  const classes = getThemeClasses(theme);

  const themes = [
    { value: "light", lable: "Light" },
    { value: "dark", lable: "Dark Sidebar" },
    { value: "colorful", lable: "Colorful" },
  ];

  return (
    <header className={classes.header}>
      <div className={classes.headerContent}>
        <div className=" flex items-center gap-4">
          <div className={classes.sidebarMenuButton}>
            <button
              className={`flex justify-center items-center ${
                theme !== "dark" && "md:hidden"
              } `}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <IoMenu className=" w-8 h-8" />
            </button>
          </div>
          <div className={classes.logo}>
            <Link to={"/"}>
              {theme === "light" ? "🌕" : theme === "dark" ? "🌑" : "🌈"} Theme
              Switcher
            </Link>
          </div>
        </div>

        <nav className={classes.navbar}>
          <div className={classes.dropdown}>
            <button
              className={classes.dropdownBtn}
              onClick={() => setIsOpenDropdown(!isOpenDropdown)}
            >
              {themes.find((t) => t.value === theme)?.lable}
              <FaChevronDown className=" w-4 h-4" />
            </button>
            {isOpenDropdown && (
              <div className={classes.dropdownMenu}>
                {themes.map((options) => (
                  <button
                    key={options.value}
                    onClick={() => {
                      setTheme(options.value as Theme);
                      setIsOpenDropdown(false);
                    }}
                    className={classes.dropdownItem}
                  >
                    {options.lable}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navlinks for light and colorful theme */}
          {theme === "dark" ? (
            <>
              <Sidebar
                navLinks={navLinks}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                dark={true}
              />
            </>
          ) : (
            <>
              <div className=" hidden md:flex justify-between items-center gap-4">
                {navLinks.map((link) => (
                  <Link key={link.title} to={link.path}>
                    {link.title}
                  </Link>
                ))}
              </div>

              <Sidebar
                navLinks={navLinks}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                dark={false}
              />
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
