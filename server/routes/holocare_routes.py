from flask import Blueprint, request, jsonify
import os
import json
from services.ai_service import generate_response

holocare_bp = Blueprint('holocare', __name__)

def get_ai_response(prompt):
    success, text = generate_response(prompt)
    if success:
        return text
    return None

@holocare_bp.route('/tutorial', methods=['POST'])
def generate_tutorial():
    data = request.json
    topic = data.get('topic')
    # New Fields
    surgeon_level = data.get('surgeonLevel', 'Resident')
    learning_mode = data.get('mode', 'Detailed')
    patient_details = data.get('patientDetails', {}) # Age, comorbidities, risk factors
    
    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    prompt = f"""
    Create a highly detailed, interactive surgical training guide for: "{topic}".
    Target Audience: {surgeon_level} Surgeon.
    Mode: {learning_mode}.
    Patient Context: {json.dumps(patient_details)}
    
    Structure the response as a JSON object with a "phases" array.
    Each phase (Pre-op, Anesthesia, Incision, Main Procedure, Closure, Post-op) should have:
    - "name": Phase Name
    - "steps": Array of steps, where each step has:
        - "title": Step Title
        - "description": Detailed instruction.
        - "critical_point": (String) A crucial warning or tip (Red/Yellow warning).
        - "tools": (String) Tools required.
        - "visual_cue": (String) What to look for anatomically.
        - "danger_zone": (String) Anatomical structures to avoid.
    
    Also include "emergency_protocols" (array) and "post_op_care" (array) at the top level.
    
    Output ONLY valid JSON.
    """
    
    ai_response = get_ai_response(prompt)
    
    if ai_response:
        try:
            cleaned_json = ai_response.replace('```json', '').replace('```', '').strip()
            result = json.loads(cleaned_json)
            return jsonify(result)
        except json.JSONDecodeError:
             return jsonify({"error": "AI response parsing failed", "raw": ai_response}), 500
    else:
        # Fallback Mock
        return jsonify({
            "phases": [
                {
                    "name": "Preparation (Mack Data)",
                    "steps": [
                        {
                            "title": "Patient Positioning",
                            "description": "Ensure patient is supine.",
                            "critical_point": "Check pressure points.",
                            "tools": "Table controls",
                            "visual_cue": "Alignment",
                            "danger_zone": "Nerves"
                        }
                    ]
                }
            ],
            "emergency_protocols": ["Call for help"],
            "post_op_care": ["Monitor vitals"]
        })
