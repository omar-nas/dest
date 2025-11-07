import React, { useState } from "react";
import translations from "../../assets/language/translations";
import "../../assets/styles/home/FAQSection.css";

function FAQSection({ language, darkMode }) {
  const texts = translations[language];
  const [activeIndex, setActiveIndex] = useState(null);

  if (!texts) return null;

  const faqs = texts.faqs;

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      className={`faq-section ${darkMode ? "dark" : ""}`}
      dir={language === "AR" ? "rtl" : "ltr"}
      id="faq"
    >
      <div className="faq-header">
        <h2 className={darkMode ? "dark-title" : ""}>{texts.faqTitle}</h2>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
          >
            <button
              className={`faq-question ${darkMode ? "dark-text" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
            </button>

            <div
              className="faq-answer"
              style={{
                maxHeight: activeIndex === index ? "200px" : "0",
                opacity: activeIndex === index ? 1 : 0,
              }}
            >
              <p className={darkMode ? "dark-text" : ""}>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQSection;
