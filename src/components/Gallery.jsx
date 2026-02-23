import React from "react";
import FadeUp from "./FadeUp";
import { galleryImages } from "../data/sampleData";
import "../styles/Gallery.scss";

const Gallery = () => {
  return (
    <section id="gallery" className="gallery-section">
      <FadeUp>
        <div className="container">
          <h2 className="section-title">गॅलरी</h2>
          <div className="gallery-grid">
            {galleryImages.map((img) => (
              <div key={img.id} className="gallery-item">
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default Gallery;
