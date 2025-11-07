import React from "react";
import "../../assets/styles/home/TestimonialsSection.css";
import translations from "../../assets/language/translations";

function TestimonialsSection({ language, darkMode }) {
  const texts = translations[language];
  if (!texts) return null;

  return (
    <section className={`testimonials-section ${darkMode ? "dark-mode" : ""}`}>
      <h2 className="testimonials-title">{texts.clientsSay}</h2>
      <div className="testimonials-container">
        {/* العميل 1 */}
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p className="testimonial-text">
            {language === "EN"
              ? "Amazing service! Fast, professional, and exceeded all my expectations. Highly recommended!"
              : "خدمة مذهلة! سريعة، محترفة، وتفوقت على جميع توقعاتي. أنصح بها بشدة!"}
          </p>
          <div className="client-info">
            <img src="https://i.pravatar.cc/100?img=5" alt="Client" />
            <h4>{language === "EN" ? "Michael Jordan" : "مايكل جوردان"}</h4>
          </div>
        </div>

        {/* العميل 2 */}
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p className="testimonial-text">
            {language === "EN"
              ? "They delivered a perfect website for my business. Very responsive team and great attention to detail."
              : "قدموا موقعًا مثاليًا لعملي. فريق سريع الاستجابة ويهتم بأدق التفاصيل."}
          </p>
          <div className="client-info">
            <img src="https://i.pravatar.cc/100?img=20" alt="Client" />
            <h4>{language === "EN" ? "Sophia Williams" : "صوفيا ويليامز"}</h4>
          </div>
        </div>

        {/* العميل 3 */}
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p className="testimonial-text">
            {language === "EN"
              ? "I love their work! Clean design, fast performance, and excellent support. Truly exceptional!"
              : "أحب عملهم! تصميم نظيف، أداء سريع، ودعم ممتاز. حقًا استثنائي!"}
          </p>
          <div className="client-info">
            <img src="https://i.pravatar.cc/100?img=32" alt="Client" />
            <h4>{language === "EN" ? "Daniel Roberts" : "دانيال روبرتس"}</h4>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
