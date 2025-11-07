import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from "react-bootstrap/Carousel";
import { gsap } from 'gsap'; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from 'react';

/* استيراد CSS */
import "../../assets/styles/home/NewsApi.css";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function NewsApi() {
  const [data, setData] = useState(null);
  const sectionRef = useRef(null);

  // Fetch news data
  useEffect(() => {
    fetch("https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=48aacbb98c9d442796a990735ed57daf")
      .then(response => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(data => setData(data))
      .catch(error => console.error("Fetch error:", error));
  }, []);

  // Scroll animation for news section
  useEffect(() => {
    const el = sectionRef.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
        },
      }
    );
  }, []);

  return (
    <div className="news-section" ref={sectionRef}>
      <h1>Latest Business News</h1>

      <div className="news-carousel">
        {!data ? (
          <p style={{ textAlign: "center", padding: "30px" }}>Loading...</p>
        ) : (
          <Carousel>
            {data.articles
              .filter(article => article.urlToImage && article.title)
              .slice(0, 10)
              .map((article, index) => (
                <Carousel.Item key={index}>
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    style={{ width: "100%", height: "400px", objectFit: "cover" }}
                  />
                  <Carousel.Caption>
                    <h3>{article.title}</h3>
                    <p>{article.description || "No description available."}</p>
                  </Carousel.Caption>
                </Carousel.Item>
              ))}
          </Carousel>
        )}
      </div>

      <div className="btn-news-page text-center">
        <button type="button" className="btn btn-outline-dark" onClick={() => window.location.href = '/NewsPage'}>
          News page
        </button>
      </div>
    </div>
  );
}

export default NewsApi;
