from flask import Flask, request, jsonify
import pickle
import numpy as np
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# Load the pre-trained model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'delivery_model.pkl')

def load_model():
    """Load the ML model from disk"""
    try:
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        return model
    except FileNotFoundError:
        print(f"Model not found at {MODEL_PATH}")
        print("Please train the model first by running: python model.py")
        return None

# Load model at startup
model = load_model()

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    model_loaded = model is not None
    return jsonify({
        'status': 'healthy',
        'model_loaded': model_loaded
    }), 200 if model_loaded else 500

@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict delivery time
    
    Expected JSON input:
    {
        "distance": float (km),
        "prep_time": float (minutes),
        "traffic": int (1=low, 2=medium, 3=high)
    }
    
    Returns:
    {
        "success": bool,
        "predicted_time": float (minutes)
    }
    """
    try:
        if model is None:
            return jsonify({
                'success': False,
                'error': 'Model not loaded. Please train the model first.'
            }), 500
        
        # Get JSON data
        data = request.get_json()
        
        # Validate input
        if not data:
            return jsonify({
                'success': False,
                'error': 'No JSON data provided'
            }), 400
        
        required_fields = ['distance', 'prep_time', 'traffic']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Extract and validate values
        try:
            distance = float(data['distance'])
            prep_time = float(data['prep_time'])
            traffic = int(data['traffic'])
        except (ValueError, TypeError) as e:
            return jsonify({
                'success': False,
                'error': f'Invalid input types: {str(e)}'
            }), 400
        
        # Validate ranges
        if distance < 0 or distance > 100:
            return jsonify({
                'success': False,
                'error': 'Distance must be between 0 and 100 km'
            }), 400
        
        if prep_time < 0 or prep_time > 120:
            return jsonify({
                'success': False,
                'error': 'Prep time must be between 0 and 120 minutes'
            }), 400
        
        if traffic not in [1, 2, 3]:
            return jsonify({
                'success': False,
                'error': 'Traffic must be 1 (low), 2 (medium), or 3 (high)'
            }), 400
        
        # Make prediction
        X = np.array([[distance, prep_time, traffic]])
        predicted_time = float(model.predict(X)[0])
        
        # Ensure minimum time
        predicted_time = max(predicted_time, 10)
        
        return jsonify({
            'success': True,
            'predicted_time': predicted_time,
            'input': {
                'distance': distance,
                'prep_time': prep_time,
                'traffic': traffic
            }
        }), 200
    
    except Exception as e:
        print(f"Prediction error: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'Error making prediction: {str(e)}'
        }), 500

if __name__ == '__main__':
    if model is None:
        print("ERROR: Model not loaded. Training model first...")
        os.system('python model.py')
        model = load_model()
    
    app.run(host='0.0.0.0', port=5001, debug=True)
