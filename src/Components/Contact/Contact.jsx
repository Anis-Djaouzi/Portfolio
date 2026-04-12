import "./Contact.scss";
import { useState } from "react";

import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Contact = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("Sending...");

    const formData = new FormData(event.target);
    formData.append("access_key", "8008014f-f638-4b76-bc08-0c609727cb31");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully ✅");
        event.target.reset();
      } else {
        setResult("Something went wrong ❌");
      }
    } catch (error) {
      setResult("Network error ❌");
    }

    setLoading(false);
  };

  return (
    <div id="contact" className="contact">
      {/* TITLE */}
      <div className="contact-title">
        <h1>Get in Touch</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      <div className="contact-section">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <h1>Let's talk</h1>

          <p>
            I’m open to freelance opportunities, collaborations or full-time
            positions. Feel free to reach out anytime.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="mail" />
              <p>yourmail@gmail.com</p>
            </div>

            <div className="contact-detail">
              <img src={call_icon} alt="phone" />
              <p>+32 000 000 000</p>
            </div>

            <div className="contact-detail">
              <img src={location_icon} alt="location" />
              <p>Namur, Belgium</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="contact-right" onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Your Message</label>
          <textarea
            name="message"
            rows="7"
            placeholder="Write your message..."
            required
          />

          <button
            type="submit"
            className="contact-submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {result && <p className="contact-result">{result}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;