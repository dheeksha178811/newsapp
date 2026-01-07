import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';

const News = ({ category }) => {

  // State to store articles
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    // Fetch news based on category
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=6a423d51dc0840e99cbf59e9e4de0c93`
    )
      .then(res => res.json())
      .then(data => {
        setArticles(data.articles || []);
      })
      .catch(error => console.error("Error fetching news:", error));

  }, [category]); // Runs when category changes

  return (
    <div>
      <h2 className="news-category-title">{category} News</h2>
      <div className="news-grid">
        {articles.map((news, index) => (
          <NewsItem
            key={index}
            title={news.title}
            description={news.description}
            image={news.urlToImage}
            url={news.url}
          />
        ))}
      </div>
    </div>
  );
};

export default News;
