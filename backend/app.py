from flask import Flask, jsonify
from flask_cors import CORS
from config.db_config import init_db
from routes.analyzer import analyzer_bp
from routes.history import history_bp

def create_app():
    """Factory function to create and configure the Flask application."""
    app = Flask(__name__)
    
    # Enable CORS for frontend connection
    CORS(app)
    
    # Initialize the SQLite database
    init_db()
    
    # Register API blueprints
    app.register_blueprint(analyzer_bp)
    app.register_blueprint(history_bp)
    
    # Root endpoint
    @app.route('/', methods=['GET'])
    def home():
        return "PhishAlert AI Backend Running", 200
        
    # Global error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Not found"}), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({"error": "Internal server error"}), 500

    return app

if __name__ == '__main__':
    app = create_app()
    print("Starting PhishAlert AI Backend on port 5000...")
    app.run(host='0.0.0.0', port=5000, debug=True)
