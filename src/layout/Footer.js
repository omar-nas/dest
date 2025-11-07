import React from "react";
import "../assets/styles/home/Footer.css";

function Footer({language, toggleLanguage }) {
  return (
    <footer className="main-footer">
      <div className="footer-top">
        <h3>Distance</h3>
        <p>
          We build modern, responsive and fast websites.
          Our mission is to deliver powerful digital experiences 
          that help businesses grow.
        </p>
      </div>

      <div className="footer-container">
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/">Services</a></li>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Connect Us</a></li>
            <li><a href="/NewsPage">News</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Our Services</h4>
          <ul>
            <li><a href="/">Web Development</a></li>
            <li><a href="/">UI/UX Design</a></li>
            <li><a href="/">Brand Identity</a></li>
            <li><a href="/">SEO Optimization</a></li>
            <li><a href="/">Custom Solutions</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: support@distance.com</p>
          <p>Phone: +962 790 000 000</p>
          <p>Location: Amman, Jordan</p>

          <div className="social-icons">
            <a href="/"><i className="bi bi-facebook"></i></a>
            <a href="/"><i className="bi bi-instagram"></i></a>
            <a href="/"><i className="bi bi-twitter-x"></i></a>
            <a href="/"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Distance. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
