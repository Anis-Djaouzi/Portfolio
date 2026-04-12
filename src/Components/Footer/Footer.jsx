import "./Footer.scss";
import { useState } from "react";

import user_icon from "../../assets/user_icon.svg";
import footer_logo from "../../assets/footer_logo.svg";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) return;

    setStatus("Subscribing...");

    setTimeout(() => {
      setStatus("Subscribed successfully ✅");
      setEmail("");
    }, 1000);
  };

  return (
    <div id="footer" className="footer">
      {/* TOP */}
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={footer_logo} alt="logo" />

          <p>
            Frontend developer passionate about building modern, scalable and
            user-friendly web applications.
          </p>
        </div>

        <form className="footer-top-right" onSubmit={handleSubscribe}>
          <div className="footer-email-input">
            <img src={user_icon} alt="user" />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="footer-subscribe">
            Subscribe
          </button>
        </form>
      </div>

      {/* DIVIDER */}
      <hr />

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p className="footer-bottom-left">
          © 2026 Alex Bennett. All rights reserved.
        </p>

        <div className="footer-bottom-right">
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>Contact</p>
        </div>
      </div>

      {/* STATUS */}
      {status && <p className="footer-status">{status}</p>}
    </div>
  );
};

export default Footer;