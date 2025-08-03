import { IoIosMail } from "react-icons/io";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";
import { FaUser } from "react-icons/fa";

const Contact = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme } = themeContext;

  const classes = getThemeClasses(theme);

  return (
    <main className={classes.main}>
      <div className={classes.content1}>
        <h1 className={classes.title}>Contact Us</h1>
        <p className={classes.paraText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga nemo
          cumque praesentium ea autem, sequi veritatis facere minima aperiam
          quod iusto et sapiente debitis a incidunt fugit! Corrupti, nam
          blanditiis!
        </p>
      </div>
      <div className={classes.content2}>
        <div className={classes.list}>
          <div className={classes.listItem}>
            <IoIosMail className=" h-5 w-5  shrink-0" />
            <span>contact@themeapp.com</span>
          </div>
          <div className={classes.listItem}>
            <FaUser className=" h-5 w-5  shrink-0" />
            <span>Theme Switcher Team</span>
          </div>
        </div>
        <div className=" m-4">
          <button className={classes.primaryButton}>Send Message</button>
        </div>
      </div>
    </main>
  );
};

export default Contact;
