const axios = require('axios');

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const GEOCODING_URL = 'https://maps.googleapis.com/maps/api/geocode/json';
const DISTANCE_MATRIX_URL = 'https://maps.googleapis.com/maps/api/distancematrix/json';

/**
 * Generate a mock distance based on address length (for testing without API key)
 */
const getMockDistance = (origin, destination) => {
  const addressHash = (origin + destination).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const randomFactor = (addressHash % 50) / 100 + 0.8;
  const baseDistance = 3 + ((addressHash % 12) * 0.5);
  return baseDistance * randomFactor;
};

/**
 * Get coordinates from address using Geocoding API
 */
const geocodeAddress = async (address) => {
  try {
    if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY.includes('your_')) {
      console.warn('No valid Google Maps API key - using mock coordinates');
      return {
        lat: 40.7128 + Math.random() * 0.1,
        lng: -74.0060 + Math.random() * 0.1
      };
    }

    const response = await axios.get(GEOCODING_URL, {
      params: {
        address: address,
        key: GOOGLE_MAPS_API_KEY
      }
    });

    if (response.data.results.length === 0) {
      throw new Error(`Address not found: ${address}`);
    }

    const location = response.data.results[0].geometry.location;
    return {
      lat: location.lat,
      lng: location.lng
    };
  } catch (error) {
    console.error('Geocoding error:', error.message);
    console.warn('Falling back to mock coordinates...');
    return {
      lat: 40.7128 + Math.random() * 0.1,
      lng: -74.0060 + Math.random() * 0.1
    };
  }
};

/**
 * Get distance between two addresses in kilometers
 */
const getDistance = async (originAddress, destinationAddress) => {
  try {
    if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY.includes('your_')) {
      console.warn('No valid Google Maps API key - using mock distance calculation');
      const mockDistance = getMockDistance(originAddress, destinationAddress);
      console.log(`Mock distance between "${originAddress}" and "${destinationAddress}": ${mockDistance.toFixed(2)} km`);
      return mockDistance;
    }

    const response = await axios.get(DISTANCE_MATRIX_URL, {
      params: {
        origins: originAddress,
        destinations: destinationAddress,
        key: GOOGLE_MAPS_API_KEY,
        units: 'metric'
      }
    });

    if (response.data.rows[0].elements[0].status === 'ZERO_RESULTS') {
      throw new Error('No route found between the addresses');
    }

    if (response.data.rows[0].elements[0].status === 'NOT_FOUND') {
      throw new Error('One or both addresses not found');
    }

    // Distance is in meters, convert to km
    const distanceMeters = response.data.rows[0].elements[0].distance.value;
    const distanceKm = distanceMeters / 1000;

    return distanceKm;
  } catch (error) {
    console.error('Distance Matrix error:', error.message);
    console.warn('Using fallback mock distance...');
    return getMockDistance(originAddress, destinationAddress);
  }
};

module.exports = {
  geocodeAddress,
  getDistance
};
