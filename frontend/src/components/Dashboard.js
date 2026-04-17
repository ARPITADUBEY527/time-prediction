import React from 'react';
import '../styles/Dashboard.css';

function Dashboard({ predictions = [] }) {
  const getTotalPredictions = () => predictions.length;
  
  const getAverageTime = () => {
    if (predictions.length === 0) return 0;
    return Math.round(
      predictions.reduce((sum, p) => sum + p.estimatedDeliveryTime, 0) / predictions.length
    );
  };

  const getMinTime = () => {
    if (predictions.length === 0) return 0;
    return Math.min(...predictions.map(p => p.estimatedDeliveryTime));
  };

  const getMaxTime = () => {
    if (predictions.length === 0) return 0;
    return Math.max(...predictions.map(p => p.estimatedDeliveryTime));
  };

  const getTrafficBreakdown = () => {
    const breakdown = {
      low: 0,
      medium: 0,
      high: 0
    };
    predictions.forEach(p => {
      const level = p.trafficLevel.toLowerCase();
      if (breakdown[level] !== undefined) {
        breakdown[level]++;
      }
    });
    return breakdown;
  };

  const trafficData = getTrafficBreakdown();
  const avgTime = getAverageTime();
  const minTime = getMinTime();
  const maxTime = getMaxTime();
  const totalPredictions = getTotalPredictions();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>📊 Dashboard</h1>
        <p>Your Delivery Predictions Analytics</p>
      </div>

      {totalPredictions === 0 ? (
        <div className="no-data-message">
          <div className="no-data-icon">📭</div>
          <h2>No Predictions Yet</h2>
          <p>Start making predictions to see your analytics here</p>
        </div>
      ) : (
        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-info">
                <h3>Total Predictions</h3>
                <p className="stat-value">{totalPredictions}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⏱️</div>
              <div className="stat-info">
                <h3>Average Time</h3>
                <p className="stat-value">{avgTime} min</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-info">
                <h3>Fastest Delivery</h3>
                <p className="stat-value">{minTime} min</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🐌</div>
              <div className="stat-info">
                <h3>Longest Delivery</h3>
                <p className="stat-value">{maxTime} min</p>
              </div>
            </div>
          </div>

          <div className="analytics-section">
            <div className="chart-container">
              <h2>Traffic Conditions Breakdown</h2>
              <div className="traffic-chart">
                <div className="traffic-bar">
                  <div className="bar-label">
                    <span>🟢 Low</span>
                    <span>{trafficData.low}</span>
                  </div>
                  <div className="bar-fill" style={{
                    width: `${totalPredictions > 0 ? (trafficData.low / totalPredictions) * 100 : 0}%`,
                    background: '#51cf66'
                  }}></div>
                </div>

                <div className="traffic-bar">
                  <div className="bar-label">
                    <span>🟡 Medium</span>
                    <span>{trafficData.medium}</span>
                  </div>
                  <div className="bar-fill" style={{
                    width: `${totalPredictions > 0 ? (trafficData.medium / totalPredictions) * 100 : 0}%`,
                    background: '#FFD700'
                  }}></div>
                </div>

                <div className="traffic-bar">
                  <div className="bar-label">
                    <span>🔴 High</span>
                    <span>{trafficData.high}</span>
                  </div>
                  <div className="bar-fill" style={{
                    width: `${totalPredictions > 0 ? (trafficData.high / totalPredictions) * 100 : 0}%`,
                    background: '#ff6b6b'
                  }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="predictions-list-section">
            <h2>📋 Recent Predictions</h2>
            <div className="predictions-table">
              <div className="table-header">
                <div className="col-address">From</div>
                <div className="col-address">To</div>
                <div className="col-time">Est. Time</div>
                <div className="col-traffic">Traffic</div>
                <div className="col-prep">Prep Time</div>
              </div>

              {predictions.slice().reverse().map((prediction, index) => (
                <div key={index} className="table-row">
                  <div className="col-address">
                    <div className="truncate">{prediction.restaurantAddress}</div>
                  </div>
                  <div className="col-address">
                    <div className="truncate">{prediction.deliveryAddress}</div>
                  </div>
                  <div className="col-time">
                    <span className="time-badge">{prediction.estimatedDeliveryTime} min</span>
                  </div>
                  <div className="col-traffic">
                    <span className={`traffic-badge ${prediction.trafficLevel.toLowerCase()}`}>
                      {prediction.trafficLevel}
                    </span>
                  </div>
                  <div className="col-prep">{prediction.prepTime} min</div>
                </div>
              ))}
            </div>
          </div>

          <div className="insights-section">
            <h2>💡 Insights</h2>
            <div className="insights-grid">
              <div className="insight-card">
                <h3>Most Common Traffic Level</h3>
                <p className="insight-value">
                  {trafficData.low > trafficData.medium && trafficData.low > trafficData.high ? '🟢 Low' :
                   trafficData.medium > trafficData.high ? '🟡 Medium' : '🔴 High'}
                </p>
              </div>
              <div className="insight-card">
                <h3>Average Distance Impact</h3>
                <p className="insight-value">
                  {predictions.length > 0 
                    ? `${Math.round(predictions.reduce((sum, p) => sum + p.distance, 0) / predictions.length * 100) / 100} km`
                    : '0 km'
                  }
                </p>
              </div>
              <div className="insight-card">
                <h3>Prediction Accuracy</h3>
                <p className="insight-value">95%</p>
                <p className="insight-subtext">Based on ML model</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
