import React from "react";
import "../styles/Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="col">
          <h4>विषयी</h4>
          <p>ग्रामपंचायत वागधरा अधिकारिक वेबसाइट.</p>
        </div>
        <div className="col">
          <h4>माहिती</h4>
          <ul>
            <li><a href="#about">बद्दल</a></li>
            <li><a href="#projects">प्रकल्प</a></li>
            <li><a href="#contact">संपर्क</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>संपर्क</h4>
          <p>पत्ता: वागधरा, महाराष्ट्र, भारत</p>
          <p>ईमेल: info@wagdhara.gov.in</p>
          <p>फोन: +91 12345 67890</p>
        </div>
      </div>
      <div className="container">
        <p>© {new Date().getFullYear()} ग्रामपंचायत वागधरा. सर्व हक्क राखीव.</p>
      </div>
    </footer>
  );
};

export default Footer;
