# 🚀 Quick Start Reference

## Installation (5 minutes)

### 1. Get API Key
- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Enable: Geocoding API, Distance Matrix API
- Create API Key

### 2. Backend Setup
```bash
cd backend
npm install
# Edit .env and add GOOGLE_MAPS_API_KEY
```

### 3. ML Model Setup
```bash
cd ../ml-model
pip install -r requirements.txt
python model.py
```

### 4. Frontend Setup
```bash
cd ../frontend
npm install
```

## Running (3 terminals)

**Terminal 1: ML Server**
```bash
cd ml-model
python app.py
# Should see: Running on http://0.0.0.0:5001
```

**Terminal 2: Backend API**
```bash
cd backend
npm start
# Should see: Server is running on port 5000
```

**Terminal 3: Frontend**
```bash
cd frontend
npm start
# Opens http://localhost:3000
```

## Testing

Fill in the form with:
- Restaurant: `123 Main St, New York, NY`
- Delivery: `456 Park Ave, New York, NY`
- Prep Time: `20`
- Traffic: `Medium`

Click "Predict" and see result!

## API Endpoints

```bash
# Prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"restaurantAddress":"123 Main St, New York, NY","deliveryAddress":"456 Park Ave, New York, NY","prepTime":20,"trafficLevel":"medium"}'

# Health Check
curl http://localhost:5000/api/health
```

## Key Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express app |
| `backend/.env` | API configuration |
| `frontend/src/App.js` | React app |
| `ml-model/app.py` | Flask server |
| `ml-model/model.py` | Model training |

## Ports

| Service | Port |
|---------|------|
| Frontend | 3000 |
| Backend | 5000 |
| ML Model | 5001 |

## Environment Variables

### Backend (.env)
```
PORT=5000
GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE
ML_SERVER_URL=http://localhost:5001
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Module not found" | Run `npm install` or `pip install` |
| "Model not found" | Run `python model.py` in ml-model |
| "API key invalid" | Update GOOGLE_MAPS_API_KEY in .env |
| "Connection refused" | Start all 3 services |
| "Port in use" | Change PORT in .env or stop service |

## Docker

```bash
docker-compose up --build
# Access at localhost:3000
```

## Documentation

- 📖 [README.md](README.md) - Full documentation
- 🏗️ [ARCHITECTURE.md](ARCHITECTURE.md) - System design
- ⚙️ [SETUP.md](SETUP.md) - Detailed setup
- 🔧 [backend/README.md](backend/README.md) - Backend guide
- ⚛️ [frontend/README.md](frontend/README.md) - Frontend guide
- 🤖 [ml-model/README.md](ml-model/README.md) - ML guide

## Features Checklist

✅ React frontend with validation
✅ Node.js backend with Express
✅ Python ML model with Random Forest
✅ Google Maps integration
✅ Error handling
✅ Loading spinner
✅ Responsive design
✅ Docker support
✅ Comprehensive documentation
✅ Sample predictions

## Next Steps

1. ✅ Complete setup
2. ✅ Test application
3. 🔄 Customize styling (optional)
4. 🔄 Integrate real data (optional)
5. 🔄 Deploy to production (optional)

---

**Need help?** Check the relevant README.md file in each directory.
