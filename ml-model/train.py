"""
ML Model Training Script

This script trains the Random Forest model for delivery time prediction
and saves it to disk for use in the Flask application.

Run this script once to train the model:
    python model.py

Then start the Flask server:
    python app.py
"""

from model import DeliveryTimeModel, create_training_data
import os

if __name__ == '__main__':
    print("=" * 60)
    print("Food Delivery Time Prediction - Model Training")
    print("=" * 60)
    
    # Create and train model
    model = DeliveryTimeModel()
    X_train, y_train = create_training_data()
    
    print(f"\nTraining Data:")
    print(f"  Samples: {X_train.shape[0]}")
    print(f"  Features: distance (km), prep_time (min), traffic (1-3)")
    
    # Train
    model.train(X_train, y_train)
    
    # Test predictions
    print(f"\n" + "=" * 60)
    print("Sample Predictions:")
    print("=" * 60)
    
    test_cases = [
        (5, 20, 1, "5 km, 20 min prep, low traffic"),
        (10, 25, 2, "10 km, 25 min prep, medium traffic"),
        (20, 30, 2, "20 km, 30 min prep, medium traffic"),
        (30, 30, 3, "30 km, 30 min prep, high traffic"),
        (40, 45, 3, "40 km, 45 min prep, high traffic"),
    ]
    
    import numpy as np
    for dist, prep, traffic, desc in test_cases:
        X_test = np.array([[dist, prep, traffic]])
        pred = model.predict(X_test)[0]
        print(f"  {desc:40s} → {pred:.1f} minutes")
    
    # Save model
    print(f"\n" + "=" * 60)
    model_path = os.path.join(os.path.dirname(__file__), 'delivery_model.pkl')
    model.save_model(model_path)
    print("=" * 60)
    print(f"\nModel ready! To start the Flask server, run:")
    print(f"  python app.py")
