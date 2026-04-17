import React from 'react';
import '../styles/About.css';

function About() {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>🚚 About DeliveryAI</h1>
        <p>Smart Delivery Time Predictions with AI</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <div className="section-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            DeliveryAI is revolutionizing food delivery by providing accurate, AI-powered time predictions. 
            We help restaurants and customers plan better by predicting delivery times with machine learning precision.
          </p>
        </section>

        <section className="about-section">
          <div className="section-icon">⚡</div>
          <h2>How It Works</h2>
          <div className="features-list">
            <div className="feature">
              <span className="feature-number">1</span>
              <div>
                <h3>Enter Addresses</h3>
                <p>Provide restaurant and delivery locations</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-number">2</span>
              <div>
                <h3>Set Parameters</h3>
                <p>Input preparation time and traffic conditions</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-number">3</span>
              <div>
                <h3>Get Predictions</h3>
                <p>Receive AI-powered delivery time estimates</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-number">4</span>
              <div>
                <h3>Track History</h3>
                <p>View all your predictions in the dashboard</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="section-icon">🤖</div>
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-logo">⚛️</div>
              <h3>React.js</h3>
              <p>Modern UI Framework</p>
            </div>
            <div className="tech-card">
              <div className="tech-logo">🟢</div>
              <h3>Node.js</h3>
              <p>Backend Server</p>
            </div>
            <div className="tech-card">
              <div className="tech-logo">🐍</div>
              <h3>Python ML</h3>
              <p>Machine Learning Model</p>
            </div>
            <div className="tech-card">
              <div className="tech-logo">🗺️</div>
              <h3>Google Maps</h3>
              <p>Location & Distance API</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="section-icon">📊</div>
          <h2>Key Features</h2>
          <ul className="features-ul">
            <li>✅ Real-time delivery time predictions</li>
            <li>✅ Traffic-aware calculations</li>
            <li>✅ Preparation time consideration</li>
            <li>✅ Distance calculation from Google Maps</li>
            <li>✅ Prediction history tracking</li>
            <li>✅ Interactive chatbot support</li>
            <li>✅ Beautiful dark theme UI</li>
            <li>✅ Mobile responsive design</li>
          </ul>
        </section>

        <section className="about-section contact-section">
          <div className="section-icon">💬</div>
          <h2>Get in Touch</h2>
          <div className="contact-info">
            <p>Have questions about DeliveryAI? Our team is here to help!</p>
            <div className="contact-buttons">
              <button className="contact-btn">📧 Email Support</button>
              <button className="contact-btn">💬 Chat with Us</button>
              <button className="contact-btn">📱 Call Us</button>
            </div>
          </div>
        </section>
      </div>

      <div className="about-footer">
        <p>© 2026 DeliveryAI. Powered by Machine Learning & Innovation</p>
      </div>
    </div>
  );
}

export default About;
