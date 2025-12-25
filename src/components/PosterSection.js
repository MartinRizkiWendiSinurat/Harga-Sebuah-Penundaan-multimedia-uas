import React from "react";
import "./PosterSection.css";

function PosterSection() {
  return (
    <div className="poster-section">
      <h2 className="poster-section__title">Poster Film</h2>

      <div className="poster-section__wrapper">
        <img
          src="/images/poster2.jpg"
          alt="Poster Film"
          className="poster-section__image"
        />
      </div>
    </div>
  );
}

export default PosterSection;
