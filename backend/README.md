# 🔧 Backend Setup Guide

## Overview

The backend is a Node.js Express API that:
- Handles prediction requests
- Integrates with Google Maps API
- Communicates with ML model
- Validates and processes data

## Project Structure

```
backend/
├── routes/
│   ├── predict.js              # Prediction API route
│   └── health.js               # Health check route
├── controllers/
│   └── predictController.js    # Prediction logic
├── services/
│   ├── googleMapsService.js    # Google Maps integration
│   └── mlService.js            # ML model integration
├── middleware/
│   └── validation.js           # Input validation
├── utils/
│   └── logger.js               # Logging utility
├── server.js                   # Main server file
├── package.json
├── .env                        # Environment variables
├── .env.example                # Environment template
├── Dockerfile
└── README.md
```

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Setup environment:**
```bash
cp .env.example .env
```

3. **Configure environment variables:**
Edit `.env` and add:
```
PORT=5000
GOOGLE_MAPS_API_KEY=your_api_key_here
ML_SERVER_URL=http://localhost:5001
NODE_ENV=development
```

## Development

Start the development server with auto-reload:
```bash
npm run dev
```

Or start regular server:
```bash
npm start
```

Server runs on: `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```

### Prediction
```
POST /api/predict
Content-Type: application/json

{
  "restaurantAddress": "string",
  "deliveryAddress": "string",
  "prepTime": number,
  "trafficLevel": "low|medium|high"
}
```

## Services

### Google Maps Service
- **geocodeAddress()** - Convert address to coordinates
- **getDistance()** - Calculate distance between two addresses

Requires valid API key with Geocoding and Distance Matrix APIs enabled.

### ML Service
- **predictDeliveryTime()** - Call ML model for prediction
- **getDefaultPrediction()** - Fallback formula if ML unavailable

Falls back to formula-based prediction if ML server is down:
```
Total Time = Prep Time + (Distance / Speed × Traffic Factor)
```

## Middleware

### Validation Middleware
Validates input:
- Required fields presence
- Traffic level values (low/medium/high)
- Prep time range
- Address format

## Error Handling

- 400 Bad Request - Invalid input
- 404 Not Found - Route not found
- 500 Internal Server Error - Server error

All errors return:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| GOOGLE_MAPS_API_KEY | API key for Google Maps | AIza... |
| ML_SERVER_URL | ML model server URL | http://localhost:5001 |
| NODE_ENV | Environment type | development |

## Logging

Logs are saved to `logs/` directory:
- `info.log` - Info level logs
- `error.log` - Error level logs
- `warn.log` - Warning level logs

## Testing API

### Using cURL
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "restaurantAddress": "123 Main St, New York, NY",
    "deliveryAddress": "456 Park Ave, New York, NY",
    "prepTime": 20,
    "trafficLevel": "medium"
  }'
```

### Using Postman
1. Create new POST request
2. URL: `http://localhost:5000/api/predict`
3. Body (JSON):
```json
{
  "restaurantAddress": "123 Main St, New York, NY",
  "deliveryAddress": "456 Park Ave, New York, NY",
  "prepTime": 20,
  "trafficLevel": "medium"
}
```

## Google Maps Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project or select existing
3. Enable APIs:
   - Geocoding API
   - Distance Matrix API
4. Create API Key:
   - Go to Credentials
   - Create API Key
   - Copy to backend/.env

## Troubleshooting

### Port already in use
```bash
# Change port in .env or use NODE command
PORT=5001 npm start
```

### Google Maps error
- Verify API key in .env
- Check if Geocoding API is enabled
- Check if Distance Matrix API is enabled
- Verify API key has no usage restrictions

### ML Server not responding
- Check if ML server is running on port 5001
- Verify ML_SERVER_URL in .env
- Backend will use fallback prediction if ML fails

### Module not found
```bash
npm install
```

## Production Deployment

1. Set NODE_ENV to production
2. Use environment variables from hosting platform
3. Enable HTTPS
4. Use process manager (PM2):
```bash
pm2 start server.js --name "food-delivery-api"
```

## Performance

- Express server handles concurrent requests
- Validation prevents invalid data processing
- Google Maps results cached in memory (can be improved with Redis)
- ML model predictions are fast (milliseconds)

## Security

- Input validation on all endpoints
- CORS enabled for cross-origin requests
- Error messages don't expose sensitive info
- Environment variables protect API keys
