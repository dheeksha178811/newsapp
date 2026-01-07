import React from 'react'

const NewsItem=({title, description, image, url}) => {
  return (
    <div className="news-card" onClick={() => window.open(url, "_blank") }>
      <img
        className="news-image"
        src={image || "https://via.placeholder.com/150"}
        alt="News"
      />
      <div className="news-content">
        <h3 className="news-title">{title}</h3>
        <p className="news-description">{description || 'No description for this news'}</p>
      </div>
    </div>
  )
}

export default NewsItem
//layout