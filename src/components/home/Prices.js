import React from "react";
import translations from "../../assets/language/translations";
import "../../assets/styles/home/Prices.css";

function Prices({ language, darkMode }) {
  const texts = translations[language];
  if (!texts) return null;

  // ترجمة الأسعار من الملف
  const prices = texts.prices;

  return (
    <section className={`prices-section ${darkMode ? "dark" : ""}`} id="prices">
      <div className="prices-header">
        <h2 className={darkMode ? "dark-title" : ""}>{texts.pricesTitle}</h2>
        <p>{texts.pricesSubtitle}</p>
      </div>

      <div className="prices-container">
        {prices.map((plan, index) => (
          <div
            key={index}
            className={`price-card ${
              index === Math.floor(prices.length / 2) ? "middle-card" : ""
            }`}
          >
            <h3>{plan.title}</h3>
            <div className="price">{plan.price}</div>
            <ul>
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button className="price-btn">{texts.getStarted}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Prices;
