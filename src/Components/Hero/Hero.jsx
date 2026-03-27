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
      <img src={profile_img} alt="" />
      <h1>
        <span>I'm Alex Bennett,</span> frontend developer based in USA.
      </h1>
      <p>
        I am a frontend developer from California, USA with 10 years of experience
        in multiple companies like Microsoft, Tesla and Apple
      </p>

      <div className="hero-action">
        <div
          onClick={() => scrollToSection("contact")}
          className="hero-connect"
        >
          Connect with me
        </div>

        <div className="hero-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;