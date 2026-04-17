import React, { useState, useEffect } from 'react';
import PredictionForm from './components/PredictionForm';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import Chatbot from './components/Chatbot';
import Dashboard from './components/Dashboard';
import About from './components/About';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Apply dark mode to document root
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [darkMode]);

  const handlePredictSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to get prediction');
      }

      setResult(data.data);
      setPredictions([...predictions, { ...data.data, timestamp: new Date() }]);
    } catch (err) {
      setError(err.message || 'An error occurred while making the prediction');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard predictions={predictions} />;
      case 'about':
        return <About />;
      default:
        return (
          <div className="app-container">
            <header className="app-header">
              <div className="header-content">
                <div className="logo-section">
                  <div className="logo">🚚</div>
                  <div>
                    <h1>DeliveryAI</h1>
                    <p>Smart Delivery Time Predictions</p>
                  </div>
                </div>
                <div className="header-stats">
                  <div className="stat">
                    <span className="stat-value">{predictions.length}</span>
                    <span className="stat-label">Predictions</span>
                  </div>
                </div>
              </div>
            </header>

            <main className="app-main">
              <div className="content-wrapper">
                <div className="form-section">
                  <div className="section-header">
                    <h2>📍 Prediction</h2>
                    <p>Enter delivery details to get AI-powered time estimates</p>
                  </div>
                  <PredictionForm onSubmit={handlePredictSubmit} loading={loading} />
                </div>

                <div className="result-section">
                  <div className="section-header">
                    <h2>📊 Results</h2>
                    <p>Your personalized delivery estimate</p>
                  </div>
                  {loading && <LoadingSpinner />}
                  {error && (
                    <div className="error-message">
                      <div className="error-icon">⚠️</div>
                      <h3>Unable to Predict</h3>
                      <p>{error}</p>
                    </div>
                  )}
                  {result && !loading && <ResultDisplay result={result} />}
                  {!result && !loading && !error && (
                    <div className="info-message">
                      <div className="info-icon">💡</div>
                      <h3>How to Get Started</h3>
                      <div className="steps">
                        <div className="step">
                          <span className="step-number">1</span>
                          <p>Enter restaurant address</p>
                        </div>
                        <div className="step">
                          <span className="step-number">2</span>
                          <p>Enter delivery address</p>
                        </div>
                        <div className="step">
                          <span className="step-number">3</span>
                          <p>Set preparation time</p>
                        </div>
                        <div className="step">
                          <span className="step-number">4</span>
                          <p>Select traffic level</p>
                        </div>
                        <div className="step">
                          <span className="step-number">5</span>
                          <p>Get instant estimate</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </main>

            <footer className="app-footer">
              <div className="footer-content">
                <p>© 2026 DeliveryAI | Powered by Machine Learning</p>
              </div>
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Bar */}
      <nav className="app-navbar">
        <div className="navbar-content">
          <div className="navbar-logo">
            <span className="logo-icon">🚚</span>
            <span className="logo-text">DeliveryAI</span>
          </div>
          <ul className="navbar-menu">
            <li>
              <button 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => setCurrentPage('home')}
              >
                🏠 Home
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => setCurrentPage('dashboard')}
              >
                📊 Dashboard
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                onClick={() => setCurrentPage('about')}
              >
                ℹ️ About
              </button>
            </li>
            <li>
              <button 
                className="nav-link theme-toggle"
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Content */}
      {renderPage()}

      {/* Chatbot Button */}
      <button 
        className="chat-button"
        onClick={() => setShowChat(!showChat)}
        title="Open Assistant"
      >
        {showChat ? '✕' : '💬'}
      </button>

      {/* Chatbot */}
      {showChat && <Chatbot onClose={() => setShowChat(false)} predictions={predictions} />}
    </div>
  );
}

export default App;
