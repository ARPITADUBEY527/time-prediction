const axios = require('axios');

const ML_SERVER_URL = process.env.ML_SERVER_URL || 'http://localhost:5001';

/**
 * Call the ML model to predict delivery time
 * Input: { distance (km), prepTime (minutes), traffic (low/medium/high) }
 * Output: { deliveryTime (minutes) }
 */
const predictDeliveryTime = async (input) => {
  try {
    // Map traffic level to numeric value
    const trafficMap = {
      'low': 1,
      'medium': 2,
      'high': 3
    };

    const trafficValue = trafficMap[input.traffic.toLowerCase()] || 2;

    // Call ML Server
    console.log('Calling ML server at:', ML_SERVER_URL);
    const response = await axios.post(`${ML_SERVER_URL}/predict`, {
      distance: input.distance,
      prep_time: input.prepTime,
      traffic: trafficValue
    }, {
      timeout: 10000
    });

    if (response.data && response.data.predicted_time) {
      return response.data.predicted_time;
    } else {
      throw new Error('Invalid response from ML model');
    }
  } catch (error) {
    console.error('ML Service error:', error.message);
    
    // Fallback prediction formula if ML server is not available
    console.warn('Using fallback prediction formula...');
    return getDefaultPrediction(input);
  }
};

/**
 * Fallback prediction using a simple formula
 * This is used if ML server is not available
 */
const getDefaultPrediction = (input) => {
  const { distance, prepTime, traffic } = input;
  
  // Base formula: time = prep_time + (distance / speed) + traffic_factor
  const baseSpeed = 30; // km/h
  const travelTime = (distance / baseSpeed) * 60; // convert to minutes
  
  // Traffic multiplier
  const trafficFactors = {
    'low': 1,
    'medium': 1.3,
    'high': 1.6
  };
  const trafficFactor = trafficFactors[traffic.toLowerCase()] || 1.3;
  
  // Calculate total time
  const totalTime = prepTime + (travelTime * trafficFactor);
  
  return Math.max(totalTime, 10); // Minimum 10 minutes
};

module.exports = {
  predictDeliveryTime
};
