// src/components/VideoPlayer.js
import React, { useEffect, useRef } from 'react';
import { Video, CloudinaryContext } from 'cloudinary-react';
import cloudinaryConfig from '../config/cloudinary';
import './VideoPlayer.css';

function VideoPlayer({ publicId, autoplay = false, controls = true, muted = false }) {
  const videoRef = useRef(null);

  useEffect(() => {
    // Initialize Cloudinary Video Player dengan advanced features
    if (window.cloudinary && videoRef.current) {
      const player = window.cloudinary.videoPlayer(videoRef.current, {
        cloud_name: cloudinaryConfig.cloudName,
        secure: true,
        controls: controls,
        autoplay: autoplay,
        muted: muted,
        // Adaptive streaming for different network speeds
        sourceTypes: ['hls', 'dash', 'mp4'],
        // Customization
        colors: {
          accent: '#e50914',
          base: '#000000',
          text: '#ffffff'
        },
        // Logo (optional - remove or customize)
        logoImageUrl: '',
        logoOnclickUrl: '',
      });

      player.source(publicId);
    }
  }, [publicId, autoplay, controls, muted]);

  return (
    <CloudinaryContext cloudName={cloudinaryConfig.cloudName}>
      <div className="video-player">
        {/* Method 1: Simple React Component */}
        <Video
          cloudName={cloudinaryConfig.cloudName}
          publicId={publicId}
          width="100%"
          controls
          preload="auto"
          sourceTypes={['hls', 'dash', 'mp4']}
          className="video-player__element"
          poster="auto"
        />
      </div>
    </CloudinaryContext>
  );
}

export default VideoPlayer;
