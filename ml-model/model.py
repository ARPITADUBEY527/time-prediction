import pickle
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import os

class DeliveryTimeModel:
    """
    Machine Learning Model for Delivery Time Prediction
    
    Features:
    - distance: Distance in kilometers (0-50)
    - prep_time: Preparation time in minutes (5-60)
    - traffic: Traffic level (1=Low, 2=Medium, 3=High)
    
    Target:
    - delivery_time: Total delivery time in minutes
    """
    
    def __init__(self):
        self.model = None
        self.scaler = None
        self.is_trained = False
        
    def train(self, X_train, y_train):
        """
        Train the Random Forest model
        
        X_train: Features array [distance, prep_time, traffic]
        y_train: Target array [delivery_time]
        """
        print("Training Random Forest model...")
        
        # Initialize and train the model
        self.model = RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=-1,
            verbose=1
        )
        
        # Train on raw features (no scaling needed for tree-based models)
        self.model.fit(X_train, y_train)
        self.is_trained = True
        
        print("Model training completed!")
        return self
    
    def predict(self, X):
        """
        Make predictions
        
        X: Features array of shape (n_samples, 3)
        Returns: Predicted delivery times
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before making predictions")
        
        predictions = self.model.predict(X)
        return np.maximum(predictions, 10)  # Ensure minimum 10 minutes
    
    def save_model(self, filepath):
        """Save model to disk"""
        with open(filepath, 'wb') as f:
            pickle.dump(self.model, f)
        print(f"Model saved to {filepath}")
    
    @staticmethod
    def load_model(filepath):
        """Load model from disk"""
        with open(filepath, 'rb') as f:
            model = pickle.load(f)
        print(f"Model loaded from {filepath}")
        return model


def create_training_data():
    """
    Generate synthetic training data for demonstration
    
    In production, use real delivery data
    """
    np.random.seed(42)
    
    # Generate realistic training data
    n_samples = 5000
    
    # Distance: 0.5 to 50 km (log distribution - more close deliveries)
    distances = np.random.exponential(scale=8, size=n_samples)
    distances = np.clip(distances, 0.5, 50)
    
    # Prep time: 5 to 60 minutes (normal distribution)
    prep_times = np.random.normal(loc=20, scale=10, size=n_samples)
    prep_times = np.clip(prep_times, 5, 60)
    
    # Traffic: 1 (low), 2 (medium), 3 (high)
    traffic = np.random.choice([1, 2, 3], size=n_samples, p=[0.4, 0.4, 0.2])
    
    # Calculate delivery time based on realistic formula
    # Base time = prep_time + (distance/speed) + traffic_factor
    base_speed = 30  # km/h
    travel_time = (distances / base_speed) * 60  # convert to minutes
    traffic_factors = np.where(traffic == 1, 1.0, np.where(traffic == 2, 1.3, 1.6))
    
    delivery_times = prep_times + (travel_time * traffic_factors)
    # Add some random noise
    delivery_times += np.random.normal(loc=0, scale=2, size=n_samples)
    delivery_times = np.maximum(delivery_times, 10)  # Minimum 10 minutes
    
    X = np.column_stack([distances, prep_times, traffic])
    y = delivery_times
    
    return X, y


def main():
    """Train and save the model"""
    
    # Create and train the model
    model = DeliveryTimeModel()
    X_train, y_train = create_training_data()
    
    print(f"Training data shape: {X_train.shape}")
    print(f"Target data shape: {y_train.shape}")
    print(f"Sample data:\n{X_train[:5]}")
    print(f"Sample targets:\n{y_train[:5]}")
    
    # Train the model
    model.train(X_train, y_train)
    
    # Make some predictions
    X_test = np.array([
        [5, 20, 1],      # 5km, 20min prep, low traffic
        [15, 25, 2],     # 15km, 25min prep, medium traffic
        [30, 30, 3]      # 30km, 30min prep, high traffic
    ])
    
    predictions = model.predict(X_test)
    print(f"\nSample predictions:")
    print(f"5km, 20min prep, low traffic → {predictions[0]:.1f} minutes")
    print(f"15km, 25min prep, medium traffic → {predictions[1]:.1f} minutes")
    print(f"30km, 30min prep, high traffic → {predictions[2]:.1f} minutes")
    
    # Save the model
    model_path = os.path.join(os.path.dirname(__file__), 'delivery_model.pkl')
    model.save_model(model_path)


if __name__ == '__main__':
    main()
