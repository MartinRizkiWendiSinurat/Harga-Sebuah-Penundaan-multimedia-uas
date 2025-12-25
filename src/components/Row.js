import React, { useRef } from 'react';
import MovieCard from './MovieCard';
import './Row.css';

function Row({ title, movies }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const { current } = rowRef;
    if (direction === 'left') {
      current.scrollLeft -= 400;
    } else {
      current.scrollLeft += 400;
    }
  };

  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__controls">
        <button className="row__control row__control--left" onClick={() => scroll('left')}>
          ‹
        </button>
        <div className="row__posters" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button className="row__control row__control--right" onClick={() => scroll('right')}>
          ›
        </button>
      </div>
    </div>
  );
}

export default Row;
