# 🚚 Food Delivery Time Prediction System

A full-stack web application that uses Machine Learning to predict food delivery times based on distance, preparation time, and traffic conditions.

## 🎯 Features

- ✅ **AI-Powered Predictions**: Random Forest ML model trained on realistic delivery data
- ✅ **Google Maps Integration**: Real distance calculation between restaurant and delivery locations
- ✅ **Beautiful UI**: Modern, responsive React frontend with Tailwind CSS styling
- ✅ **Real-time Predictions**: Fast API responses with fallback predictions
- ✅ **Error Handling**: Comprehensive validation and error messages
- ✅ **Loading States**: Smooth loading spinner during prediction
- ✅ **Mobile Responsive**: Works seamlessly on all devices
- ✅ **Docker Support**: Easy deployment with Docker Compose

## 🏗️ Architecture

```
food-delivery-prediction/
├── frontend/                 # React.js UI
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── styles/          # CSS files
│   │   └── App.js
│   └── package.json
├── backend/                  # Node.js Express API
│   ├── routes/              # API routes
│   ├── controllers/         # Business logic
│   ├── services/            # External services (Google Maps, ML)
│   ├── middleware/          # Validation & error handling
│   └── server.js
├── ml-model/                # Python ML Model
│   ├── model.py             # Model training
│   ├── app.py               # Flask server
│   └── requirements.txt
└── README.md
```

## 📋 Tech Stack

### Frontend
- **React.js** 18.2 - UI Framework
- **CSS3** - Styling with animations
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Cors** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

### Machine Learning
- **Python 3.9** - Programming language
- **Scikit-learn** - ML library with Random Forest
- **Flask** - REST API server
- **NumPy & Pandas** - Data processing

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.9+
- Google Maps API Key ([Get it here](https://console.cloud.google.com/))

### Installation

1. **Clone the repository**
```bash
cd food-delivery-prediction
```

2. **Setup Backend**
```bash
cd backend
npm install
# Create .env file with your Google Maps API Key
cp .env.example .env
# Edit .env and add your GOOGLE_MAPS_API_KEY
```

3. **Setup ML Model**
```bash
cd ../ml-model
pip install -r requirements.txt
# Train the model
python model.py
# Start ML server (in a separate terminal)
python app.py
```

4. **Setup Frontend**
```bash
cd ../frontend
npm install
# Create .env file
cp .env.example .env
```

### Running the Application

**Terminal 1 - ML Model Server (Port 5001)**
```bash
cd ml-model
python app.py
```

**Terminal 2 - Backend API Server (Port 5000)**
```bash
cd backend
npm install
npm start
# For development with auto-reload:
npm run dev
```

**Terminal 3 - Frontend Development Server (Port 3000)**
```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## 🐳 Docker Setup

Run all services with Docker Compose:

```bash
docker-compose up --build
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- ML Model: http://localhost:5001

## 📚 API Documentation

### POST /api/predict

**Request:**
```json
{
  "restaurantAddress": "123 Main St, New York, NY",
  "deliveryAddress": "456 Park Ave, New York, NY",
  "prepTime": 20,
  "trafficLevel": "medium"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "restaurantAddress": "123 Main St, New York, NY",
    "deliveryAddress": "456 Park Ave, New York, NY",
    "distance": "2.50",
    "prepTime": 20,
    "trafficLevel": "medium",
    "estimatedDeliveryTime": 35,
    "unit": "minutes"
  },
  "message": "Estimated delivery time: 35 minutes"
}
```

### GET /api/health

Health check endpoint to verify services are running.

## 🤖 Machine Learning Model

### Model Type
- **Algorithm**: Random Forest Regressor
- **Training Samples**: 5000 synthetic delivery records
- **Features**:
  - Distance (km): 0.5 - 50
  - Preparation Time (minutes): 5 - 60
  - Traffic Level: 1 (Low), 2 (Medium), 3 (High)

### Target
- **Delivery Time** (minutes): Total estimated time

### Sample Predictions
- 5km, 20min prep, low traffic → ~25 minutes
- 15km, 25min prep, medium traffic → ~45 minutes
- 30km, 30min prep, high traffic → ~80 minutes

### Training
To retrain the model with new data:
```bash
cd ml-model
python model.py
```

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
GOOGLE_MAPS_API_KEY=your_api_key_here
ML_SERVER_URL=http://localhost:5001
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Google Maps API Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable:
   - Geocoding API
   - Distance Matrix API
4. Create an API Key
5. Add to backend `.env` file

## 🎨 UI Features

### Input Form
- Restaurant and delivery address fields
- Preparation time input (0-120 minutes)
- Traffic level selector (Low/Medium/High)
- Real-time validation
- Submit button with loading state

### Results Display
- Large, prominent delivery time estimate
- Time category indicator (Quick/Standard/Extended)
- Detailed information breakdown
- Time distribution visualization
- Helpful notes and disclaimers

### Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly buttons and inputs
- Readable on devices 320px - 2560px wide

## 📊 Data Flow

```
1. User enters addresses and details in React UI
   ↓
2. Frontend sends POST request to Backend API
   ↓
3. Backend validates input
   ↓
4. Backend calls Google Maps API to calculate distance
   ↓
5. Backend sends distance + prep time + traffic to ML Model
   ↓
6. ML Model returns prediction
   ↓
7. Backend returns formatted result to Frontend
   ↓
8. Frontend displays prediction with visualization
```

## 🧪 Testing

### Test Backend API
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

### Test ML Model
```bash
curl -X POST http://localhost:5001/predict \
  -H "Content-Type: application/json" \
  -d '{
    "distance": 5,
    "prep_time": 20,
    "traffic": 2
  }'
```

## 🐛 Troubleshooting

### ML Model not loaded
```bash
# Make sure to train the model first
cd ml-model
python model.py
```

### Backend can't reach ML Server
```bash
# Check if ML server is running
# Update ML_SERVER_URL in backend/.env if needed
```

### Google Maps API Error
```bash
# Verify API key is correct and APIs are enabled:
# - Geocoding API
# - Distance Matrix API
```

### CORS Issues
```bash
# Make sure frontend is on localhost:3000
# Backend already has CORS enabled for all origins
```

## 📈 Performance Optimization

- **Frontend**: 
  - Component memoization
  - Lazy loading
  - CSS modules for reduced bundle size

- **Backend**:
  - Request validation middleware
  - Error handling with fallback predictions
  - Connection pooling for Google Maps API

- **ML Model**:
  - Pickled model for fast loading
  - Vectorized predictions
  - Fallback formula if server is unavailable

## 🚀 Production Deployment

### Heroku
```bash
heroku create food-delivery-prediction
git push heroku main
```

### AWS
- Use EC2 for servers
- Use S3 for ML model storage
- Use RDS for database (future)

### Google Cloud
- Use Cloud Run for serverless deployment
- Use Cloud Storage for models

## 📝 Future Enhancements

- [ ] Real-time order tracking
- [ ] Historical delivery data integration
- [ ] Weather-based predictions
- [ ] Driver availability consideration
- [ ] Custom ML model training with real data
- [ ] Database for prediction history
- [ ] Advanced map visualization
- [ ] Mobile app (React Native)
- [ ] REST API documentation (Swagger)
- [ ] User authentication
- [ ] Analytics dashboard

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ by AI Assistant** | Last Updated: 2024
