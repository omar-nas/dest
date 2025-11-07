import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import NewsPage from "../pages/NewsPage";
import ServicesPage from "../pages/ServicesPage";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import "../assets/styles/global.css"
import { useState,useEffect } from 'react';

function AppRoutes() {

 const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("EN");

  // ✅ تطبيق الوضع المظلم فعلياً على body عند التغيير
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // ✅ تبديل الوضع المظلم
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // ✅ تبديل اللغة مع الاتجاه
  const toggleLanguage = () => {
    const newLang = language === "EN" ? "AR" : "EN";
    setLanguage(newLang);
    document.body.setAttribute("dir", newLang === "AR" ? "rtl" : "ltr");
  };

  return (
    <Router>
      <div className={`app-container ${darkMode ? "dark" : ""}`}>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          language={language}
          toggleLanguage={toggleLanguage}
        />

        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} language={language} />} />
          <Route path="/NewsPage" element={<NewsPage darkMode={darkMode} language={language} />} />
          <Route path="/ServicesPage" element={<ServicesPage darkMode={darkMode} language={language} />} />

        </Routes>

        <Footer language={language}
          toggleLanguage={toggleLanguage} />
      </div>
    </Router>
  );
}

export default AppRoutes;
