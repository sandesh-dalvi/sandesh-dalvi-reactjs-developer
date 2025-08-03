import { BiStar } from "react-icons/bi";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";

const Home = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme } = themeContext;

  const classes = getThemeClasses(theme);

  const features = [
    "Dynamic theme switching with persistent storage",
    "Responsive design across all devices",
    "Three distinct visual themes",
    "TypeScript for enhanced development",
    "Context API for state management",
  ];

  return (
    <main className={classes.main}>
      <div
        className={` ${classes.content1} flex justify-center items-center gap-6 `}
      >
        <div className="">
          <h1 className={classes.title}>Welcome to Theme Switcher</h1>
          <p className={classes.paraText}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione
            dolores vel sit, officia assumenda neque cumque voluptatem quidem,
            excepturi et blanditiis. Deserunt, iure libero. Molestiae dolor
            adipisci architecto omnis error!
          </p>
          <button className={classes.primaryButton}>Get Started</button>
        </div>
        <div className="hidden md:flex justify-center items-center">
          <img src="./hero.png" alt="" className=" max-h-[500px]" />
        </div>
      </div>

      <div className={classes.content2}>
        <h2 className={classes.sectionTitle}>Features</h2>
        <div className={classes.list}>
          {features.map((feature, i) => (
            <div className={classes.listItem} key={i}>
              <BiStar className=" w-5 h-5 text-yellow-500 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Home;
