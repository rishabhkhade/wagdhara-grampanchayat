import React from "react";
import FadeUp from "./FadeUp";
import "../styles/Hero.scss";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <FadeUp>
        <div className="hero-content">
          <h1>ग्रामपंचायत <span className="highlight">वागधरा</span></h1>
          <p>आपल्याचे सर्वांचे स्वागत आहे</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn primary">ऑनलाइन तिकीट बुक</a>
            <a href="#about" className="btn secondary">अधिक माहिती</a>
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default Hero;
