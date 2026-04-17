const validatePredictInput = (req, res, next) => {
  const { restaurantAddress, deliveryAddress, prepTime, trafficLevel } = req.body;

  // Check required fields
  if (!restaurantAddress || !deliveryAddress || prepTime === undefined || !trafficLevel) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: restaurantAddress, deliveryAddress, prepTime, trafficLevel'
    });
  }

  // Validate traffic level
  const validTrafficLevels = ['low', 'medium', 'high'];
  if (!validTrafficLevels.includes(trafficLevel.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: 'Invalid traffic level. Must be: low, medium, or high'
    });
  }

  // Validate prep time
  const prepTimeNum = parseFloat(prepTime);
  if (isNaN(prepTimeNum) || prepTimeNum < 0) {
    return res.status(400).json({
      success: false,
      message: 'Prep time must be a valid positive number'
    });
  }

  // Validate addresses
  if (typeof restaurantAddress !== 'string' || restaurantAddress.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Restaurant address must be a non-empty string'
    });
  }

  if (typeof deliveryAddress !== 'string' || deliveryAddress.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Delivery address must be a non-empty string'
    });
  }

  next();
};

module.exports = { validatePredictInput };
