// Loading Component
// Displays loading spinner

import React from 'react';
import '../styles/Loading.css';

export default function Loading({ fullscreen = false, size = 'medium' }) {
  return (
    <div className={`loading-container ${fullscreen ? 'fullscreen' : ''}`}>
      <div className={`spinner ${size === 'large' ? 'large' : ''}`}></div>
      <p className="loading-text">Loading...</p>
    </div>
  );
}
