const express = require('express');
const router = express.Router();
const predictController = require('../controllers/predictController');
const { validatePredictInput } = require('../middleware/validation');

// POST endpoint for delivery time prediction
router.post('/predict', validatePredictInput, predictController.predictDeliveryTime);

module.exports = router;
