import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot({ onClose, predictions }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm DeliveryAI Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const lower = userMessage.toLowerCase();

    if (lower.includes('help') || lower.includes('how')) {
      return "I can help you predict delivery times! Just fill in the form on the left with:\n• Restaurant address\n• Delivery address\n• Preparation time\n• Traffic level\n\nThen click 'Predict' to get an estimate!";
    }

    if (lower.includes('traffic')) {
      return "🚗 Traffic affects delivery time significantly:\n• Low traffic: Standard speeds, +0% time\n• Medium traffic: Slower speeds, +30% time\n• High traffic: Very congested, +60% time\n\nAlways consider traffic conditions for accurate estimates!";
    }

    if (lower.includes('fastest') || lower.includes('quick')) {
      return "⚡ To get the fastest delivery:\n1. Choose nearby restaurants\n2. Pick off-peak hours (10-11am, 2-3pm)\n3. Check for low traffic conditions\n4. Order from restaurants with low prep time\n\nThese factors combined can save 10-20 minutes!";
    }

    if (lower.includes('average') || lower.includes('typical')) {
      return "📊 Average delivery times:\n• Local (0-5 km): 20-30 minutes\n• Medium (5-15 km): 35-50 minutes\n• Far (15-30 km): 50-80 minutes\n• Extra far (30+ km): 80+ minutes\n\nThese vary based on prep time and traffic!";
    }

    if (lower.includes('stats') || lower.includes('history')) {
      if (predictions.length === 0) {
        return "📈 No predictions yet! Make your first prediction to see stats here.";
      }
      const avgTime = Math.round(
        predictions.reduce((sum, p) => sum + p.estimatedDeliveryTime, 0) / predictions.length
      );
      return `📈 Your Stats:\n• Total predictions: ${predictions.length}\n• Average delivery time: ${avgTime} minutes\n• Latest: ${Math.round(predictions[predictions.length - 1].estimatedDeliveryTime)} min`;
    }

    if (lower.includes('tip') || lower.includes('advice')) {
      const tips = [
        "💡 Tip: Order during lunch prep (11am-1pm) often has predictable times!",
        "💡 Tip: Peak hours (6-8pm) can add 15-30 minutes to delivery!",
        "💡 Tip: Weekends are usually busier than weekdays!",
        "💡 Tip: Weather affects delivery - rainy days slow things down!",
        "💡 Tip: Closer restaurants = faster delivery and fresher food!"
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    }

    if (lower.includes('weather') || lower.includes('rain')) {
      return "🌧️ Weather impact:\n• Clear skies: Normal speed\n• Rainy: +20-30 minutes\n• Snowy: +40-50 minutes\n• Foggy: +10-15 minutes\n\nOur AI accounts for typical weather patterns!";
    }

    if (lower.includes('goodbye') || lower.includes('bye')) {
      return "👋 Goodbye! Feel free to ask anytime you need help with delivery predictions!";
    }

    return "I can help with delivery predictions! Try asking about:\n• How to use the predictor\n• Traffic impact\n• Average times\n• Tips for faster delivery\n• Your prediction stats\n\nWhat would you like to know?";
  };

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages([...messages, userMessage]);
    setInput('');

    // Add bot response after a short delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: generateBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h3>🤖 DeliveryAI Assistant</h3>
        <button className="close-button" onClick={onClose}>×</button>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-avatar">
              {message.sender === 'bot' ? '🤖' : '👤'}
            </div>
            <div className="message-content">
              <div className="message-text">
                {message.text.split('\n').map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-input-area">
        <div className="suggested-prompts">
          <button onClick={() => setInput('How do I use this?')}>How to use?</button>
          <button onClick={() => setInput('Traffic tips')}>Traffic tips</button>
          <button onClick={() => setInput('My stats')}>My stats</button>
          <button onClick={() => setInput('Quick delivery tips')}>Fast tips</button>
        </div>

        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="chatbot-input"
          />
          <button
            onClick={handleSendMessage}
            className="send-button"
            disabled={input.trim() === ''}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
