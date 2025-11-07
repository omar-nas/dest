import React from "react";
import translations from "../assets/language/translations";
import "../assets/styles/Service/ServicesPage.css";

function ServicesPage({ language }) {
  const texts = translations[language];
  const { servicesPageCards, servicesExtraSection } = texts;

  return (
    <section className="service-page">
      <div className="service-header">
        <h1>{texts.servicesPageTitle}</h1>
        <p>{texts.servicesPageDescription}</p>
      </div>

      {/* الكروت */}
      <div className="service-grid">
        {servicesPageCards.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-img">
              <img src={service.image} alt={service.title} />
            </div>
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* السكشن الإضافي */}
      <div className="service-extra-section">
        <div className="extra-image">
          <img src={servicesExtraSection.image} alt={servicesExtraSection.title} />
        </div>
        <div className="extra-text">
          <h2>{servicesExtraSection.title}</h2>
          <p>{servicesExtraSection.text}</p>
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;
