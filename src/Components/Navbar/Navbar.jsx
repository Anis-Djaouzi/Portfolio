import "./Navbar.scss";
import logo from "../../assets/logo.svg";
import underline from "../../assets/nav_underline.svg";
import { useEffect, useState } from "react";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const sections = ["home", "about", "services", "work", "contact"];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setIsOpen(false);
    }
  };

  // 🔥 SCROLL SPY (important part)
  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            current = sectionId;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="navbar">
      <img src={logo} alt="logo" />

      <img
        src={menu_open}
        className="nav-mob-open"
        onClick={() => setIsOpen(true)}
        alt=""
      />

      <ul className={`nav-menu ${isOpen ? "open" : ""}`}>
        <img
          src={menu_close}
          className="nav-mob-close"
          onClick={() => setIsOpen(false)}
          alt=""
        />

        {sections.map((item) => (
          <li key={item} onClick={() => scrollToSection(item)}>
            {item.charAt(0).toUpperCase() + item.slice(1)}

            {active === item && (
              <img src={underline} alt="active" />
            )}
          </li>
        ))}
      </ul>

      <div
        className="nav-connect"
        onClick={() => scrollToSection("contact")}
      >
        Connect With Me
      </div>
    </div>
  );
};

export default Navbar;