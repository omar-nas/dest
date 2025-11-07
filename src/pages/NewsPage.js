import React, { useEffect, useState } from "react";
import "../assets/styles/NewsApi/NewsPage.css";

function NewsDetailsPage() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);

  // جلب البيانات من API
  useEffect(() => {
    fetch(
      "https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=48aacbb98c9d442796a990735ed57daf"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.articles) setArticles(data.articles);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleNext = () => {
    setIndex((prev) => (prev + 1 < articles.length ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 >= 0 ? prev - 1 : articles.length - 1));
  };

  if (!articles.length)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  const article = articles[index];

  return (
    <div className="news-details-container">
      {article.urlToImage && (
        <img src={article.urlToImage} alt={article.title} />
      )}

      <div className="news-details-content">
        <h2>{article.title}</h2>

        <p>
          <strong>Source:</strong> {article.source?.name || "Unknown"} |{" "}
          <strong>Date:</strong> {new Date(article.publishedAt).toLocaleString()}
        </p>

        <p className="main-content">{article.description}</p>

        <p>{article.content || "No additional content available."}</p>

        <a
          className="read-article-btn btn btn-outline-dark"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read Full Article
        </a>

        <div className="navigation-buttons">
          <button onClick={handlePrev}>◀ Previous</button>
          <button onClick={handleNext}>Next ▶</button>
        </div>
      </div>
    </div>
  );
}

export default NewsDetailsPage;
