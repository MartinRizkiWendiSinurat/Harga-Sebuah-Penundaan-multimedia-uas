import React from 'react';
import { useNavigate } from 'react-router-dom';
import { featuredMovie } from '../data/videos';
import './Banner.css';

function Banner() {
  const navigate = useNavigate();

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  const handlePlay = () => {
    navigate(`/player/${featuredMovie.id}`);
  };

  return (
    <header 
      className="banner"
      style={{
        backgroundImage: `url(${featuredMovie.backdrop})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">{featuredMovie.title}</h1>
        
        <div className="banner__buttons">
          <button className="banner__button" onClick={handlePlay}>
            ▶ Putar
          </button>
          <button className="banner__button banner__button--info">
            ℹ Selengkapnya
          </button>
        </div>

        <div className="banner__info">
          <span className="banner__rating">{featuredMovie.rating}</span>
          <span>{featuredMovie.year}</span>
          <span>{featuredMovie.duration}</span>
        </div>

        <h1 className="banner__description">
          {truncate(featuredMovie.description, 150)}
        </h1>
      </div>

      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
