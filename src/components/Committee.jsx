import React from "react";
import FadeUp from "./FadeUp";
import { committeeMembers } from "../data/sampleData";
import "../styles/Committee.scss";

const Committee = () => {
  return (
    <section id="committee" className="committee-section">
      <FadeUp>
        <div className="container">
          <h2 className="section-title">पंचायत समिती</h2>
          <div className="member-grid">
            {committeeMembers.map((m) => (
              <div
                key={m.id}
                className={`member-card ${m.featured ? "featured" : ""}`}
              >
                <img src={m.photo} alt={m.name} />
                <h3>{m.name}</h3>
                <p>{m.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default Committee;
