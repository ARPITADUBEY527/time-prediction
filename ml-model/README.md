# 🤖 ML Model Setup Guide

## Overview

The Machine Learning component consists of:
- **model.py** - Random Forest model training
- **app.py** - Flask REST API server
- **requirements.txt** - Python dependencies

## Project Structure

```
ml-model/
├── model.py                    # Model training code
├── app.py                      # Flask API server
├── train.py                    # Training script
├── requirements.txt            # Python dependencies
├── delivery_model.pkl          # Trained model (generated)
├── Dockerfile
└── README.md
```

## Installation

1. **Create virtual environment (recommended):**
```bash
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

## Training the Model

**First time setup - train the model:**
```bash
python model.py
```

This will:
- Generate synthetic training data (5000 samples)
- Train Random Forest model
- Show sample predictions
- Save model to `delivery_model.pkl`

**Output example:**
```
Training data shape: (5000, 3)
Training Random Forest model...
Model training completed!

Sample predictions:
5km, 20min prep, low traffic → 25.3 minutes
15km, 25min prep, medium traffic → 47.2 minutes
30km, 30min prep, high traffic → 82.1 minutes

Model saved to delivery_model.pkl
```

## Running the Flask Server

```bash
python app.py
```

Server starts on: `http://localhost:5001`

**Output:**
```
WARNING in app.run_simple
 * Running on http://0.0.0.0:5001
 * Debug mode: on
```

## API Endpoints

### Health Check
```
GET http://localhost:5001/health
```

Response:
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

### Prediction
```
POST http://localhost:5001/predict
Content-Type: application/json

{
  "distance": 15,
  "prep_time": 25,
  "traffic": 2
}
```

Response:
```json
{
  "success": true,
  "predicted_time": 45.23,
  "input": {
    "distance": 15,
    "prep_time": 25,
    "traffic": 2
  }
}
```

## Model Details

### Algorithm: Random Forest Regressor
- **Trees**: 100
- **Max Depth**: 15
- **Min Samples Split**: 5
- **Min Samples Leaf**: 2
- **Random State**: 42

### Input Features

| Feature | Type | Range | Description |
|---------|------|-------|-------------|
| Distance | Float | 0.5 - 50 km | Delivery distance |
| Prep Time | Float | 5 - 60 min | Preparation time |
| Traffic | Int | 1, 2, 3 | 1=Low, 2=Medium, 3=High |

### Output

| Target | Type | Range | Description |
|--------|------|-------|-------------|
| Delivery Time | Float | 10+ min | Estimated delivery time |

### Training Data

Generated synthetic data based on realistic patterns:
- **Distance**: Exponential distribution (more short deliveries)
- **Prep Time**: Normal distribution (centered at 20 min)
- **Traffic**: Categorical (40% low, 40% medium, 20% high)
- **Delivery Time**: Calculated formula + noise

## Sample Predictions

```
Distance | Prep Time | Traffic | Predicted Time
---------|-----------|---------|----------------
5 km     | 20 min    | Low     | ~25 min
10 km    | 25 min    | Medium  | ~38 min
15 km    | 30 min    | Medium  | ~48 min
20 km    | 30 min    | Medium  | ~55 min
30 km    | 30 min    | High    | ~82 min
40 km    | 45 min    | High    | ~110 min
```

## Testing

### Using cURL
```bash
curl -X POST http://localhost:5001/predict \
  -H "Content-Type: application/json" \
  -d '{
    "distance": 5,
    "prep_time": 20,
    "traffic": 1
  }'
```

### Using Python
```python
import requests

response = requests.post('http://localhost:5001/predict', json={
    'distance': 5,
    'prep_time': 20,
    'traffic': 1
})

print(response.json())
```

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| Flask | 2.3.2 | Web framework |
| scikit-learn | 1.3.0 | ML library |
| NumPy | 1.24.3 | Numerical computing |
| Pandas | 2.0.3 | Data processing |
| python-dotenv | 1.0.0 | Environment variables |
| gunicorn | 21.2.0 | Production server |

## Updating the Model

To retrain with new data:

1. Update `create_training_data()` in `model.py` to use real data
2. Run training:
```bash
python model.py
```
3. Model automatically saved as `delivery_model.pkl`

## Production Deployment

### Using Gunicorn
```bash
gunicorn -w 4 -b 0.0.0.0:5001 app:app
```

### Using Docker
```bash
docker build -t ml-model .
docker run -p 5001:5001 ml-model
```

## Troubleshooting

### Model not found
```bash
# Train the model first
python model.py
```

### Port already in use
```bash
# Use different port
python -c "import os; os.environ['FLASK_PORT'] = '5002'" && python app.py
```

### Import errors
```bash
# Reinstall dependencies
pip install --upgrade -r requirements.txt
```

### Prediction errors
- Check input values are within expected ranges
- Verify distance >= 0
- Verify prep_time >= 0
- Verify traffic in [1, 2, 3]

## Performance

- Model loading: < 100ms
- Prediction time: < 10ms
- Handles concurrent requests efficiently
- Memory usage: ~50MB

## Future Improvements

- [ ] Integrate real delivery data
- [ ] Add model versioning
- [ ] Implement feature scaling
- [ ] Add confidence intervals
- [ ] Cross-validation metrics
- [ ] Model monitoring and alerting
- [ ] Automated retraining pipeline
- [ ] A/B testing framework

## References

- [scikit-learn Random Forest](https://scikit-learn.org/stable/modules/ensemble.html#random-forests)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [NumPy Guide](https://numpy.org/doc/stable/)
