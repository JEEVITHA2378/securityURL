from flask import Blueprint, jsonify
from config.db_config import get_all_logs, delete_log

history_bp = Blueprint('history', __name__)

@history_bp.route('/history', methods=['GET'])
def get_history():
    """Endpoint to retrieve analyzed URLs from the database for a specific user."""
    from flask import request
    try:
        user_id = request.args.get('user_id')
        logs = get_all_logs(user_id)
        return jsonify(logs), 200
    except Exception as e:
        return jsonify({"error": str(e), "message": "Failed to fetch history from database."}), 500

@history_bp.route('/history/<int:log_id>', methods=['DELETE'])
def delete_history_log(log_id):
    """Endpoint to delete a specific history log."""
    try:
        success = delete_log(log_id)
        if success:
            return jsonify({"message": "Log deleted successfully."}), 200
        else:
            return jsonify({"error": "Log not found."}), 404
    except Exception as e:
        return jsonify({"error": str(e), "message": "Failed to delete log."}), 500
