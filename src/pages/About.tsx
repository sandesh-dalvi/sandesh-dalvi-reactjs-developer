import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";

const About = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme } = themeContext;

  const classes = getThemeClasses(theme);

  return (
    <main className={classes.main}>
      <div className={classes.content1}>
        <h1 className={classes.title}>About ThemeApp</h1>
        <p className={classes.paraText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga nemo
          cumque praesentium ea autem, sequi veritatis facere minima aperiam
          quod iusto et sapiente debitis a incidunt fugit! Corrupti, nam
          blanditiis!
        </p>
        <p className={classes.paraText}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur
          tempore quam accusamus voluptates excepturi accusantium tenetur libero
          aliquid ut dolorem!
        </p>
      </div>
      <div className={classes.content2}>
        <div className={classes.grid}>
          <div className={classes.card}>
            <h3 className={classes.cardTitle}>Theme 1: Minimilist</h3>
            <p className={classes.paraText}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
              ab, commodi blanditiis quia laboriosam quisquam optio id
              distinctio porro placeat.
            </p>
          </div>
          <div className={classes.card}>
            <h3 className={classes.cardTitle}>Theme 2: Dark Sidebar</h3>
            <p className={classes.paraText}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
              ab, commodi blanditiis quia laboriosam quisquam optio id
              distinctio porro placeat.
            </p>
          </div>
          <div className={classes.card}>
            <h3 className={classes.cardTitle}>Theme 3: Colorful</h3>
            <p className={classes.paraText}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
              ab, commodi blanditiis quia laboriosam quisquam optio id
              distinctio porro placeat.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
