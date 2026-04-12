import "./Service.scss";
import theme_pattern from "../../assets/theme_pattern.svg";
import Services_Data from "../../assets/services_data";
import arrow_icon from "../../assets/arrow_icon.svg";

const Service = () => {
  return (
    <div id="services" className="services">
      {/* TITLE */}
      <div className="services-title">
        <h1>My Services</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      {/* GRID */}
      <div className="services-container">
        {Services_Data.map((service) => (
          <div key={service.s_no} className="services-card">
            <div className="service-number">{service.s_no}</div>

            <h2>{service.s_name}</h2>

            <p>{service.s_desc}</p>

            <div className="services-readmore">
              <span>Read More</span>
              <img src={arrow_icon} alt="arrow" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;