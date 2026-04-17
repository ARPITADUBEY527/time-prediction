# 📋 Setup Instructions

## Complete Setup Guide

Follow these steps to get the entire Food Delivery Time Prediction System running.

### Prerequisites

- Node.js 16+ (Download from [nodejs.org](https://nodejs.org/))
- Python 3.9+ (Download from [python.org](https://www.python.org/))
- Google Maps API Key ([Get here](https://console.cloud.google.com/))
- Git (Optional, for version control)

### Step 1: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable these APIs:
   - Geocoding API
   - Distance Matrix API
4. Create an API Key (Credentials → Create Credentials → API Key)
5. Copy the API key (you'll need this later)

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# OR on macOS/Linux:
cp .env.example .env

# Edit .env and replace YOUR_API_KEY
# Open .env in your editor and set:
# GOOGLE_MAPS_API_KEY=YOUR_ACTUAL_API_KEY_HERE
```

**Windows (PowerShell):**
```powershell
$env:GOOGLE_MAPS_API_KEY = "your_api_key_here"
```

### Step 3: Setup ML Model

```bash
cd ../ml-model

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Train the model (first time only)
python model.py

# Output should show:
# Model training completed!
# Model saved to delivery_model.pkl
```

### Step 4: Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# OR on macOS/Linux:
cp .env.example .env
```

### Step 5: Start Services

You need 3 terminals running:

**Terminal 1 - ML Model Server (Port 5001)**
```bash
cd ml-model
# Activate venv if not already (on Windows)
venv\Scripts\activate
python app.py

# Expected output:
# * Running on http://0.0.0.0:5001
# * Debug mode: on
```

**Terminal 2 - Backend API Server (Port 5000)**
```bash
cd backend
npm start

# For development with auto-reload:
npm run dev

# Expected output:
# Server is running on port 5000
# Environment: development
```

**Terminal 3 - Frontend Development Server (Port 3000)**
```bash
cd frontend
npm start

# Expected output:
# Local: http://localhost:3000
# Application will open in browser
```

### Step 6: Test the Application

1. Open browser to `http://localhost:3000`
2. Fill in the form:
   - Restaurant Address: `123 Main St, New York, NY`
   - Delivery Address: `456 Park Ave, New York, NY`
   - Preparation Time: `20`
   - Traffic Level: `Medium`
3. Click "Predict Delivery Time"
4. See the prediction result!

## ✅ Verification Checklist

- [ ] Node.js and npm installed
- [ ] Python 3.9+ installed
- [ ] Google Maps API key obtained and configured
- [ ] Backend .env file has GOOGLE_MAPS_API_KEY
- [ ] ML model trained (delivery_model.pkl created)
- [ ] All three services running on correct ports

## 🔍 Testing Individual Components

### Test Backend
```bash
# In a new terminal
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d "{\"restaurantAddress\":\"123 Main St, New York, NY\",\"deliveryAddress\":\"456 Park Ave, New York, NY\",\"prepTime\":20,\"trafficLevel\":\"medium\"}"
```

### Test ML Model
```bash
# In a new terminal
curl -X POST http://localhost:5001/predict \
  -H "Content-Type: application/json" \
  -d "{\"distance\":5,\"prep_time\":20,\"traffic\":2}"
```

### Test Frontend
```bash
# Browser: http://localhost:3000
# Fill form and submit
```

## 🐛 Common Issues & Solutions

### Issue: "GOOGLE_MAPS_API_KEY is required"
**Solution:** Make sure you have the correct API key in `backend/.env`

### Issue: "Model not found"
**Solution:** 
```bash
cd ml-model
python model.py
```

### Issue: "Connection refused on port 5001"
**Solution:** ML server not running. Start it first in separate terminal

### Issue: "npm: command not found"
**Solution:** Node.js not installed. Download from nodejs.org

### Issue: "python: command not found"
**Solution:** Python not installed. Download from python.org

### Issue: Port already in use
**Solution:** 
```bash
# Find what's using the port and kill it, or change port in .env
```

### Issue: CORS errors
**Solution:** Make sure all services are running and frontend is on localhost:3000

## 🚀 Using Docker (Alternative)

If you have Docker installed:

```bash
# Build and run all services
docker-compose up --build

# Services will be available at:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# ML Model: http://localhost:5001

# Stop services
docker-compose down
```

## 📁 Project Structure

```
food-delivery-prediction/
├── backend/                    # Node.js Express API
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   └── .env
├── ml-model/                   # Python ML Model
│   ├── model.py
│   ├── app.py
│   ├── requirements.txt
│   └── delivery_model.pkl
├── frontend/                   # React.js UI
│   ├── package.json
│   ├── public/
│   ├── src/
│   └── .env
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🎯 Next Steps

1. Explore the application UI
2. Try different addresses and scenarios
3. Check backend logs for API calls
4. Review code structure in each directory
5. Customize styling if needed
6. Deploy to production when ready

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Python Flask](https://flask.palletsprojects.com/)
- [Google Maps API](https://developers.google.com/maps)
- [scikit-learn](https://scikit-learn.org/)

## 💡 Tips

1. Keep all three terminals open during development
2. Use `.env` files to manage configuration
3. Check browser console (F12) for frontend errors
4. Check terminal output for backend errors
5. Read error messages carefully - they often suggest solutions

## 🎉 You're Ready!

Your Food Delivery Time Prediction System is now running. Enjoy!

For issues or questions, check the README.md in each directory.
