import React from "react";
import FadeUp from "./FadeUp";
import { logoUrl } from "../data/sampleData";
import "../styles/LogoSection.scss";

const LogoSection = () => {
  return (
    <section id="logo" className="logo-section">
      <FadeUp>
        <div className="container">
          <img src={logoUrl} alt="ग्रामपंचायत लोगो" />
        </div>
      </FadeUp>
    </section>
  );
};

export default LogoSection;
