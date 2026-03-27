import "./Contact.scss"
import { useState } from "react"
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'


const Contact = () => {
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "8008014f-f638-4b76-bc08-0c609727cb31");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }
  };

    return (
        <div id="contact" className="contact" >
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam officiis quia ex eum fugit nulla laboriosam, magni eveniet fugiat, veniam, facere maxime.</p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="" /><p>greatstackdev@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" /><p>+772-825-524</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="" /><p>CA, United States</p>
                        </div>
                    </div>
                </div>
                <form className="contact-right" onSubmit={onSubmit}>
                    <label>Your Name</label>
                    <input type="text" placeholder="Enter your name" name="name" required />

                    <label>Your Email</label>
                    <input type="email" placeholder="Enter your email" name="email" required />

                    <label>Write your message here</label>
                    <textarea name="message" rows="8" placeholder="Enter your message" required></textarea>

                    <button type="submit" className="contact-submit">
                        Submit now
                    </button>

                    <p>{result}</p> {/* لعرض النتيجة */}
                </form>
            </div>
        </div>
    )
}

export default Contact ;