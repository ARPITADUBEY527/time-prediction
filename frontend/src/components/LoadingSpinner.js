import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner">
        <div className="spinner-inner"></div>
      </div>
      <p className="loading-text">Predicting delivery time...</p>
      <p className="loading-subtext">Calculating distance and analyzing traffic conditions</p>
    </div>
  );
}

export default LoadingSpinner;
