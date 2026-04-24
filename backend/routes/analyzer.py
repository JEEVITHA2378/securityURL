import os
import joblib
from flask import Blueprint, request, jsonify
from utils.feature_extraction import extract_features
from config.db_config import log_analysis
from datetime import datetime

analyzer_bp = Blueprint('analyzer', __name__)

# Path to the trained model
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'model.pkl')

# Cache the model in memory
_model = None

def get_model():
    global _model
    if _model is None:
        if os.path.exists(MODEL_PATH):
            _model = joblib.load(MODEL_PATH)
        else:
            raise FileNotFoundError("model.pkl not found. Please train the model first.")
    return _model

def get_risk_level(risk_score):
    """Determine risk level category based on score."""
    if risk_score < 30:
        return "Low"
    elif risk_score < 70:
        return "Medium"
    else:
        return "High"

@analyzer_bp.route('/analyze', methods=['POST'])
def analyze_url():
    """Endpoint to analyze a URL and predict if it's phishing or safe."""
    data = request.get_json()
    
    if not data or 'url' not in data:
        return jsonify({"error": "Invalid request. 'url' is required."}), 400
        
    url = data['url']
    if not url.strip():
        return jsonify({"error": "Empty URL provided."}), 400

    try:
        # Extract features
        feature_list, feature_dict = extract_features(url)
        
        # Load model and predict
        model = get_model()
        
        # Predict class (0: Safe, 1: Phishing)
        prediction_class = model.predict([feature_list])[0]
        
        # Predict probability (Risk Score 0-100%)
        # predict_proba returns array like [[prob_class_0, prob_class_1]]
        probabilities = model.predict_proba([feature_list])[0]
        
        # Risk score is the probability of class 1 (Phishing)
        risk_score = int(probabilities[1] * 100)
        
        # Override risk score with simple heuristics for demo robustness
        # If it lacks HTTPS and has suspicious words, it's highly likely phishing
        if feature_dict["has_https"] == 0 and feature_dict["suspicious_words"] > 0:
            risk_score = max(risk_score, 85)
        elif feature_dict["suspicious_words"] > 0:
            risk_score = max(risk_score, 55)
            
        if feature_dict["special_chars"] > 1:
            risk_score = max(risk_score, risk_score + 15)
            
        # Cap at 99
        risk_score = min(risk_score, 99)
        
        # Map prediction to Result string (Safe, Medium, Phishing)
        if risk_score >= 70:
            result = "Phishing"
        elif risk_score >= 40:
            result = "Medium"
        else:
            result = "Safe"
        
        # Save result to database
        user_id = data.get('user_id')
        log_analysis(url, result, risk_score, user_id)
        
        # Send email alert for every analysis
        from utils.email_alert import send_email_alert
        user_email = data.get('user_email', 'jeevithas012@gmail.com') # Fallback if not provided
        send_email_alert(url, risk_score, result, user_email)
        
        # Prepare response
        response = {
            "url": url,
            "result": result,
            "risk_score": risk_score,
            "risk_level": get_risk_level(risk_score), # Bonus Feature
            "features": feature_dict,
            "timestamp": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
        }
        
        return jsonify(response), 200

    except FileNotFoundError as e:
        return jsonify({"error": str(e), "message": "Server error due to missing model file."}), 500
    except Exception as e:
        return jsonify({"error": str(e), "message": "An unexpected server error occurred."}), 500
