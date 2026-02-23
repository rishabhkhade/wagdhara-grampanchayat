import React from "react";
import FadeUp from "./FadeUp";
import { contactInfo } from "../data/sampleData";
import "../styles/Contact.scss";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <FadeUp>
        <div className="container">
          <h2 className="section-title">संपर्क माहिती</h2>
          <div className="contact-cards">
            <div className="card">
              <div className="icon">📞</div>
              <h3>आपत्कालीन नंबर</h3>
              <p>{contactInfo.emergency}</p>
            </div>
            <div className="card">
              <div className="icon">✉️</div>
              <h3>ईमेल</h3>
              <p>{contactInfo.email}</p>
            </div>
            <div className="card">
              <div className="icon">📍</div>
              <h3>पत्ता</h3>
              <p>{contactInfo.address}</p>
            </div>
          </div>
          <div className="map-container">
            <iframe
              src={contactInfo.mapEmbedUrl}
              title="Google Map"
              frameBorder="0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </FadeUp>
    </section>
  );
};

export default Contact;
