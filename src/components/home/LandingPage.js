import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { gsap } from "gsap";
import img1 from "../../assets/images/louvre-7146800_640.jpg";
import img2 from "../../assets/images/sheikh-zayed-grand-mosque-9868660_640.jpg";
import img3 from "../../assets/images/skyscrapers-9596809_640.jpg";
import translations from "../../assets/language/translations";
/* استيراد CSS */
import "../../assets/styles/home/LandingPage.css";


function LandingPage({ language, darkMode }) {
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const imageRef = useRef(null);
  const lineRef = useRef(null);

  const texts = [
    {
      title: "Build Better Websites.",
      subtitle: "We design and develop modern, high-performing websites that grow your business.",
      image: img1,
    },
    {
      title: "Your Brand, Elevated.",
      subtitle: "Custom web solutions crafted to showcase your brand and engage your audience.",
      image: img2,
    },
    {
      title: "Fast. Secure. Stunning.",
      subtitle: "From design to deployment, we deliver pixel-perfect websites that convert.",
      image: img3,
    },
  ];

  const [index, setIndex] = useState(0);

  // 🟢 First animation on load for heading, subheading, image
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      [headingRef.current, subheadingRef.current],
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 1.2, ease: "power3.out", stagger: 0.2 }
    );
    tl.fromTo(
      [imageRef.current],
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
      "<0.7"
    );
  }, []);

  // 🟢 Animation line
  useEffect(() => {
    const el = lineRef.current;
    const isMobile = window.innerWidth <= 767;

    gsap.fromTo(
      el,
      { scaleY: 0, transformOrigin: isMobile ? "left center" : "top center" },
      { scaleY: 1.1, duration: 12.1, repeat: -1, ease: "linear" }
    );
  }, []);

  // 🟢 Change text every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to([headingRef.current, subheadingRef.current], {
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % texts.length);
          gsap.fromTo(
            [headingRef.current, subheadingRef.current],
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
          );
        },
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [texts.length]);

  // 🟢 Change image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to([imageRef.current], {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % texts.length);
          gsap.fromTo([imageRef.current], { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power3.out" });
        },
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <Container fluid className="d-flex align-items-center justify-content-center" style={{ width: "70%", paddingTop: "10%" }}>
      <Row className="align-items-center justify-content-center text-center text-md-start g-4" style={{ maxWidth: "1271px", width: "100%" }}>
        {/* Text */}
        <Col xs={{ span: 12, order: 3 }} md={{ span: 4, order: 1 }}>
          <h1 ref={headingRef} className="fw-bold mb-3" style={{ lineHeight: 1.1, fontSize: "clamp(2.5rem, 5vw, 5rem)" }}>
            {texts[index].title}
          </h1>
          <h3 ref={subheadingRef} style={{ color: "gray", fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>
            {texts[index].subtitle}
          </h3>
          <br />
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "md-start" }}>
            <button className="landing-btn landing-btn-primary">Contact us</button>
            <button className="landing-btn landing-btn-outline">About us</button>
          </div>
        </Col>

        {/* Animated line */}
        <Col xs={{ span: 12, order: 2 }} md={{ span: 4, order: 2 }} className="d-flex justify-content-center align-items-center" style={{ minHeight: "80px" }}>
          <div ref={lineRef} className="animated-line"></div>
        </Col>

        {/* Image */}
        <Col xs={{ span: 12, order: 1 }} md={{ span: 4, order: 3 }} className="d-flex justify-content-center">
          <img ref={imageRef} src={texts[index].image} alt="Landing" style={{ width: "100%", maxWidth: "450px", borderRadius: "8px", objectFit: "cover" }} />
        </Col>
      </Row>
    </Container>
  );
}

export default LandingPage;
