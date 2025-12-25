import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import { videos } from '../data/videos';
import './Player.css';

function Player() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Get video data from database
  const video = videos[id] || videos[1];

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="player">
      <div className="player__header">
        <button className="player__back" onClick={handleBack}>
          ← Kembali ke Beranda
        </button>
      </div>
      
      <div className="player__video-container">
        {/* Cloudinary Video Player */}
        <VideoPlayer 
          publicId={video.publicId}
          autoplay={true}
          controls={true}
        />
      </div>
      
      <div className="player__info">
        <h1 className="player__title">{video.title}</h1>
        <div className="player__metadata">
          <span className="player__year">{video.year}</span>
          <span className="player__rating">{video.rating}</span>
          <span className="player__duration">{video.duration}</span>
          {video.genre && <span className="player__genre">{video.genre}</span>}
        </div>
        <p className="player__description">
          {video.description}
        </p>
      </div>
    </div>
  );
}

export default Player;
