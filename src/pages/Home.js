import React, { useState, useEffect } from "react";
import LandingPage from "../components/home/LandingPage";
import NewsApi from "../components/home/NewsApi";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import Prices from "../components/home/Prices";
import FAQSection from "../components/home/FAQSection";

function Home({ darkMode , language }) {
  // const [darkMode, setDarkMode] = useState(false);
  // const [language, setLanguage] = useState("EN");

  // ✅ تطبيق الوضع المظلم على body
  // useEffect(() => {
  //   if (darkMode) {
  //     document.body.classList.add("dark-mode");
  //   } else {
  //     document.body.classList.remove("dark-mode");
  //   }
  // }, [darkMode]);

  // ✅ تبديل الوضع
  // const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // ✅ تبديل اللغة مع الاتجاه
  // const toggleLanguage = () => {
  //   const newLang = language === "EN" ? "AR" : "EN";
  //   setLanguage(newLang);
  //   document.body.setAttribute("dir", newLang === "AR" ? "rtl" : "ltr");
  // };

  return (
    <div
      className={`home-container ${darkMode ? "dark-mode" : ""}`}
      style={{ minHeight: "100vh", transition: "background-color 0.4s" }}
    >
      <LandingPage darkMode={darkMode} />
      <ServicesSection language={language} darkMode={darkMode} />
      <NewsApi darkMode={darkMode} />
      <Prices language={language} darkMode={darkMode} />
      <TestimonialsSection language={language} darkMode={darkMode} />
      <FAQSection language={language} darkMode={darkMode} />
    </div>
  );
}

export default Home;
