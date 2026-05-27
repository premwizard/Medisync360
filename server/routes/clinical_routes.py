from flask import Blueprint, request, jsonify
import json
import logging
from services.session_service import create_session, append_message, get_session
from services.ai_service import generate_response

clinical_bp = Blueprint("clinical", __name__)
logger = logging.getLogger(__name__)

AI_SPECIALISTS = [
    {
        "id": "cardiology",
        "name": "Dr. Amelia Hart",
        "specialty": "Cardiology",
        "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Amelia"
    },
    {
        "id": "neurology",
        "name": "Dr. Nathan Cole",
        "specialty": "Neurology",
        "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Nathan"
    },
    {
        "id": "internal_medicine",
        "name": "Dr. Sophia Martinez",
        "specialty": "Internal Medicine",
        "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia"
    },
    {
        "id": "pharmacology",
        "name": "Dr. Ethan Brooks",
        "specialty": "Pharmacology",
        "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan"
    }
]

@clinical_bp.route("/specialists", methods=["GET"])
def get_specialists():
    return jsonify({"success": True, "specialists": AI_SPECIALISTS})

@clinical_bp.route("/start-session", methods=["POST"])
def start_session():
    data = request.json
    user_id = data.get("userId")
    specialist_id = data.get("specialistId")
    if not user_id or not specialist_id:
        return jsonify({"success": False, "error": "Missing required fields"}), 400
    
    session_id = create_session(user_id, specialist_id)
    return jsonify({"success": True, "sessionId": session_id})

@clinical_bp.route("/message", methods=["POST"])
def clinical_message():
    try:
        data = request.json or {}
        user_id = data.get("userId", "anonymous")
        specialist_id = data.get("specialistId", "general")
        session_id = data.get("sessionId")
        message = data.get("message", "")

        if not message:
            return jsonify({"success": False, "error": "Message required", "specialistId": specialist_id}), 200

        # Auto-initialize session if missing
        if not session_id:
            if not user_id or not specialist_id:
                return jsonify({"success": False, "error": "Missing session identity", "specialistId": specialist_id}), 200
            session_id = create_session(user_id, specialist_id)

        append_message(session_id, "user", message)

        # Find specialist info for prompt
        spec_info = next((s for s in AI_SPECIALISTS if s['id'] == specialist_id), AI_SPECIALISTS[2])

        success, ai_response = generate_response(message, spec_info['name'], spec_info['specialty'])

        if not success:
            return jsonify({
                "success": False,
                "error": "AI model service unavailable",
                "specialistId": specialist_id
            }), 200

        # AI service now returns structured JSON directly
        if isinstance(ai_response, dict):
            # Store the JSON response as string in session
            append_message(session_id, "assistant", json.dumps(ai_response))
            return jsonify({
                "success": True,
                "sessionId": session_id,
                "specialist": spec_info,
                "specialistId": specialist_id,
                **ai_response
            })
        else:
            # Fallback for string responses (shouldn't happen with new service)
            append_message(session_id, "assistant", ai_response)
            return jsonify({
                "success": True,
                "sessionId": session_id,
                "specialist": spec_info,
                "specialistId": specialist_id,
                "clinicalSummary": ai_response
            })

    except Exception as e:
        logger.error(f"Clinical Message Route Error: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Clinical engine recovered from unexpected error",
            "specialistId": data.get("specialistId", "general")
        }), 200
