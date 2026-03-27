import "./Navbar.scss";
import logo from "../../assets/logo.svg";
import underline from "../../assets/nav_underline.svg";
import { useRef, useState } from "react";
import menu_open from "../../assets/menu_open.svg"
import menu_close from "../../assets/menu_close.svg"

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0" ;
  }
  const closeMenu = () => {
    menuRef.current.style.right = "-350px" ;
  }

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenu(id);
    }
};

  return (
    <div className="navbar">
      <img src={logo} alt="" />
      <img src={menu_open} onClick={openMenu} alt="" className="nav-mob-open" />

      <ul ref={menuRef} className="nav-menu">
        <img src={menu_close} onClick={closeMenu} alt="" className="nav-mob-close" />
        <li onClick={() => scrollToSection("home")}>
          Home
          {menu === "home" && <img src={underline} alt="" />}
        </li>

        <li onClick={() => scrollToSection("about")}>
          About Me
          {menu === "about" && <img src={underline} alt="" />}
        </li>

        <li onClick={() => scrollToSection("services")}>
          Services
          {menu === "services" && <img src={underline} alt="" />}
        </li>

        <li onClick={() => scrollToSection("work")}>
          Portfolio
          {menu === "work" && <img src={underline} alt="" />}
        </li>

        <li onClick={() => scrollToSection("contact")}>
          Contact
          {menu === "contact" && <img src={underline} alt="" />}
        </li>
      </ul>

      <div onClick={() => scrollToSection("contact")} className="nav-connect">Connect With Me</div>
    </div>
  );
};

export default Navbar;