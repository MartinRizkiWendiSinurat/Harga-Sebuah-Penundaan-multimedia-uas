import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/player/${movie.id}`);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <img
        className="movie-card__poster"
        src={movie.thumbnail}   // ✅ PERBAIKAN UTAMA
        alt={movie.title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/poster2.jpg"; // fallback jika error
        }}
      />

      <div className="movie-card__overlay">
        <h3 className="movie-card__title">{movie.title}</h3>
        <button className="movie-card__play">▶ Putar</button>
      </div>
    </div>
  );
}

export default MovieCard;
