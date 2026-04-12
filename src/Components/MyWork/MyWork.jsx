import "./MyWork.scss";
import theme_pattern from "../../assets/theme_pattern.svg";
import mywork_data from "../../assets/mywork_data";
import arrow_icon from "../../assets/arrow_icon.svg";

const MyWork = () => {
  return (
    <div id="work" className="mywork">
      {/* TITLE */}
      <div className="mywork-title">
        <h1>My Latest Work</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      {/* PROJECT GRID */}
      <div className="mywork-container">
        {mywork_data.map((work) => (
          <div key={work.w_no} className="project-card">
            <img src={work.w_img} alt={work.w_name} />

            <div className="project-overlay">
              <h3>{work.w_name}</h3>
              <p>View Project</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mywork-showmore">
        <p>Show More Projects</p>
        <img src={arrow_icon} alt="arrow" />
      </div>
    </div>
  );
};

export default MyWork;