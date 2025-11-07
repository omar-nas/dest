import React from "react";
import serviceImg from "../../assets/images/service.png";
import translations from "../../assets/language/translations";
import "../../assets/styles/home/ServicesSection.css";

function ServicesSection({ language, darkMode }) {
  const texts = translations[language];
  if (!texts) return null;

  return (
    <section className="service-section" id="services">
      {/* ✅ العنوان الرئيسي في الأعلى */}
      <div className="services-header">
      <h2 className={darkMode ? "dark-title" : ""}>
        {texts.ourServicesTitle}
      </h2>
    </div>

      {/* ✅ عرض جميع الخدمات */}
      {texts.services.map((service, index) => (
        <div
          key={index}
          className={`service-container ${index === 1 ? "reverse" : ""}`} // الثانية فقط معكوسة
        >
          <div className="service-text">
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <a href="/services" className="service-btn">
              {texts.viewServices}
            </a>
          </div>

          <div className="service-img">
            <img src={serviceImg} alt={service.title} />
          </div>
        </div>
      ))}
    </section>
  );
}

export default ServicesSection;
