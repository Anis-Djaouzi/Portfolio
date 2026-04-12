import "./About.scss";
import theme_pattern from "../../assets/theme_pattern.svg";
import profile_img from "../../assets/about_profile.svg";

const skills = [
  { name: "HTML & CSS", level: 90 },
  { name: "React Js", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "Next Js", level: 75 },
];

const About = () => {
  return (
    <div id="about" className="about">
      {/* TITLE */}
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      {/* CONTENT */}
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="profile" />
        </div>

        <div className="about-right">
          <div className="about-para">
            <p>
              I am a passionate frontend developer focused on building modern,
              responsive and high-performance web applications using React.
            </p>
            <p>
              I enjoy turning complex problems into simple, beautiful and
              intuitive solutions that deliver great user experiences.
            </p>
          </div>

          {/* SKILLS */}
          <div className="about-skills">
            {skills.map((skill) => (
              <div key={skill.name} className="about-skill">
                <p>{skill.name}</p>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>10+</h1>
          <p>Years Experience</p>
        </div>

        <div className="about-achievement">
          <h1>185+</h1>
          <p>Projects Completed</p>
        </div>

        <div className="about-achievement">
          <h1>1500+</h1>
          <p>Happy Clients</p>
        </div>
      </div>
    </div>
  );
};

export default About;