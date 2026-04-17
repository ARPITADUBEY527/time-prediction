const googleMapsService = require('../services/googleMapsService');
const mlService = require('../services/mlService');

exports.predictDeliveryTime = async (req, res) => {
  try {
    const {
      restaurantAddress,
      deliveryAddress,
      prepTime,
      trafficLevel
    } = req.body;

    // Step 1: Get distance from Google Maps API
    console.log('Fetching distance from Google Maps API...');
    const distance = await googleMapsService.getDistance(
      restaurantAddress,
      deliveryAddress
    );

    if (!distance) {
      return res.status(400).json({
        success: false,
        message: 'Could not calculate distance. Please check the addresses.'
      });
    }

    // Step 2: Prepare data for ML model
    const modelInput = {
      distance: distance,
      prepTime: parseFloat(prepTime),
      traffic: trafficLevel.toLowerCase()
    };

    console.log('Sending data to ML model:', modelInput);

    // Step 3: Get prediction from ML model
    const deliveryTime = await mlService.predictDeliveryTime(modelInput);

    if (!deliveryTime) {
      return res.status(500).json({
        success: false,
        message: 'Error getting prediction from ML model'
      });
    }

    // Step 4: Return result
    res.status(200).json({
      success: true,
      data: {
        restaurantAddress,
        deliveryAddress,
        distance: distance.toFixed(2),
        prepTime: parseFloat(prepTime),
        trafficLevel,
        estimatedDeliveryTime: Math.round(deliveryTime),
        unit: 'minutes'
      },
      message: `Estimated delivery time: ${Math.round(deliveryTime)} minutes`
    });

  } catch (error) {
    console.error('Error in predictDeliveryTime:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error predicting delivery time'
    });
  }
};
