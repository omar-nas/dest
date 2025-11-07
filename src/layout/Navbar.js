import React, { useState, useEffect } from "react";
import "../assets/styles/home/Navbar.css";
import translations from "../../src/assets/language/translations";
import { useTheme } from "../context/ThemeContext"; // 🔹 استدعاء الكونتكست للوضع الليلي

function Navbar({language, toggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme(); // ✅ جلب الوضع الليلي من الكونتكست

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  // ✅ النصوص حسب اللغة
  const texts = translations[language] || translations.EN;

  return (
   <nav
      className={`navbar navbar-expand-lg shadow-sm nav-style`}
    >
      <div className="container-fluid">
        {/* روابط أقصى اليسار */}
        <div className="nav-left d-none d-lg-flex">
          <a className="nav-link text-white" href="/">{texts.home}</a>
          <a className="nav-link text-white" href="/ServicesPage">{texts.service}</a>
          <a className="nav-link text-white" href="/">{texts.about}</a>
          <a className="nav-link text-white" href="/">{texts.connect}</a>
          <a className="nav-link text-white" href="/NewsPage">{texts.news}</a>
        </div>

        {/* كلمة Distance في المنتصف */}
        <div className="logo-container">
          <a className="navbar-brand agbalumo-text logo" href="/">
            Distance
          </a>
        </div>

        {/* أزرار أقصى اليمين */}
        <div className="nav-right d-none d-lg-flex align-items-center">
          <button className="btn px-3 get-started-btn">{texts.getStarted}</button>
          
          {/* ✅ زر الوضع الليلي */}
          <button className="btn btn-outline-light mx-2" onClick={toggleDarkMode}>
            {darkMode ? (
              <i className="bi bi-sun"></i>
            ) : (
              <i className="bi bi-moon"></i>
            )}
          </button>

          {/* ✅ زر تغيير اللغة */}
          <button className="btn btn-outline-light px-3" onClick={toggleLanguage}>
            {language === "EN" ? "AR" : "EN"}
          </button>
        </div>

        {/* زر القائمة للهواتف */}
        <button
          className="navbar-toggler d-lg-none"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* القائمة المنسدلة للهواتف */}
        {menuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-left">
              <a className="nav-link text-white my-2" href="/">{texts.home}</a>
              <a className="nav-link text-white my-2" href="/ServicePage">{texts.service}</a>
              <a className="nav-link text-white my-2" href="/">{texts.about}</a>
              <a className="nav-link text-white my-2" href="/">{texts.connect}</a>
              <a className="nav-link text-white my-2" href="/NewsPage">{texts.news}</a>
            </div>
            <div className="mobile-menu-right">
              <button className="btn btn-outline-light my-2 get-started-btn">
                {texts.getStarted}
              </button>
              <button className="btn btn-outline-light my-2" onClick={toggleDarkMode}>
                {darkMode ? <i className="bi bi-sun"></i> : <i className="bi bi-moon"></i>}
              </button>
              <button className="btn btn-outline-light my-2" onClick={toggleLanguage}>
                {language === "EN" ? "AR" : "EN"}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
