import React from "react";
import FadeUp from "./FadeUp";
import { projects } from "../data/sampleData";
import "../styles/Projects.scss";

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <FadeUp>
        <div className="container">
          <h2 className="section-title">प्रकल्प</h2>
          <div className="project-grid">
            {projects.map((p) => (
              <div key={p.id} className="project-card">
                <div className="image-wrapper">
                  <img src={p.image} alt={p.title} />
                  {p.status && <span className="status-badge">{p.status}</span>}
                </div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default Projects;
