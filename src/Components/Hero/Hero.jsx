import "./Hero.scss";
import profile_img from "../../assets/profile_img.svg";

const Hero = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home" className="hero">
      <img className="hero-img" src={profile_img} alt="profile" />

      <h1>
        <span>I'm Alex Bennett,</span> frontend developer based in USA.
      </h1>

      <p>
        I build modern, responsive and high-performance web applications using
        React and modern frontend technologies. Focused on clean UI and great UX.
      </p>

      <div className="hero-action">
        <div
          onClick={() => scrollToSection("contact")}
          className="hero-connect"
        >
          Connect with me
        </div>

        <a
          href="/resume.pdf"
          download
          className="hero-resume"
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;