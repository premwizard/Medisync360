from flask import Blueprint, jsonify
from services.ai_service import test_groq_connection

ai_bp = Blueprint("ai", __name__)

@ai_bp.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "server": "running"}), 200

@ai_bp.route("/test", methods=["GET"])
def test_ai():
    from services.ai_service import generate_response
    success, response = generate_response("Hello, are you operational? Respond with a clinical greeting.")
    if success:
        return jsonify({"success": True, "response": response})
    return jsonify({"success": False, "error": response}), 500
