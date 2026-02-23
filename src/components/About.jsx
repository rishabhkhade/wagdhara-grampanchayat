import React from "react";
import FadeUp from "./FadeUp";
import { aboutInfo, aboutStats } from "../data/sampleData";
import "../styles/About.scss";

const About = () => {
  return (
    <section id="about" className="about-section">
      <FadeUp>
        <div className="container">
          <h2 className="section-title">ग्रामपंचायत माहिती</h2>
          <div className="stats-grid">
            {aboutStats.map((s) => (
              <div key={s.id} className="stat-card">
                <div className="icon">{s.icon}</div>
                <div className="value">{s.value}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default About;
