import os
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier

def train_and_save_model():
    print("Training dummy Random Forest model...")
    
    # Synthetic data matching our 5 features:
    # Features: [url_length, num_dots, has_https, special_chars, suspicious_words]
    # Labels: 0 (Safe), 1 (Phishing)
    
    X_train = pd.DataFrame([
        # Safe examples
        [20, 2, 1, 0, 0],
        [35, 2, 1, 1, 0],
        [40, 3, 1, 0, 0],
        [15, 1, 1, 0, 0],
        [50, 2, 1, 2, 0],
        
        # Phishing examples
        [150, 5, 0, 5, 2],
        [120, 4, 1, 4, 1],
        [200, 6, 0, 8, 3],
        [85,  4, 0, 3, 1],
        [110, 5, 1, 6, 2],
    ], columns=['url_length', 'num_dots', 'has_https', 'special_chars', 'suspicious_words'])
    
    y_train = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Save the model to the backend root directory
    model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_and_save_model()
