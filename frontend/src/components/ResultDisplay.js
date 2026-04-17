import React from 'react';
import './ResultDisplay.css';

function ResultDisplay({ result }) {
  const trafficEmoji = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
  };

  const getTimeCategory = (minutes) => {
    if (minutes <= 20) return { label: 'Quick', emoji: '⚡' };
    if (minutes <= 40) return { label: 'Standard', emoji: '🕐' };
    return { label: 'Extended', emoji: '⏳' };
  };

  const timeCategory = getTimeCategory(result.estimatedDeliveryTime);

  return (
    <div className="result-display">
      <div className="result-header">
        <h2>✓ Prediction Result</h2>
      </div>

      <div className="time-display">
        <div className="time-emoji">{timeCategory.emoji}</div>
        <div className="time-value">
          {result.estimatedDeliveryTime}
          <span className="time-unit">min</span>
        </div>
        <div className="time-category">{timeCategory.label} Delivery</div>
      </div>

      <div className="result-details">
        <div className="detail-row">
          <span className="detail-label">📍 Restaurant Address:</span>
          <span className="detail-value">{result.restaurantAddress}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">📦 Delivery Address:</span>
          <span className="detail-value">{result.deliveryAddress}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">📏 Distance:</span>
          <span className="detail-value">{result.distance} km</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">🍳 Preparation Time:</span>
          <span className="detail-value">{result.prepTime} minutes</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">
            {trafficEmoji[result.trafficLevel.toLowerCase()]} Traffic Level:
          </span>
          <span className="detail-value">
            {result.trafficLevel.charAt(0).toUpperCase() + result.trafficLevel.slice(1)}
          </span>
        </div>
      </div>

      <div className="result-breakdown">
        <h3>⏱️ Time Breakdown</h3>
        <div className="breakdown-item">
          <span className="breakdown-label">Prep Time:</span>
          <div className="breakdown-bar">
            <div
              className="breakdown-fill prep"
              style={{
                width: `${(result.prepTime / result.estimatedDeliveryTime) * 100}%`,
              }}
            ></div>
          </div>
          <span className="breakdown-value">{result.prepTime}m</span>
        </div>
        <div className="breakdown-item">
          <span className="breakdown-label">Travel + Traffic:</span>
          <div className="breakdown-bar">
            <div
              className="breakdown-fill travel"
              style={{
                width: `${((result.estimatedDeliveryTime - result.prepTime) / result.estimatedDeliveryTime) * 100}%`,
              }}
            ></div>
          </div>
          <span className="breakdown-value">
            {Math.round(result.estimatedDeliveryTime - result.prepTime)}m
          </span>
        </div>
      </div>

      <div className="result-note">
        <p>
          💡 <strong>Note:</strong> This is an AI-powered estimate based on distance, traffic
          conditions, and preparation time. Actual delivery time may vary.
        </p>
      </div>
    </div>
  );
}

export default ResultDisplay;
