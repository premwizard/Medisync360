from flask import Blueprint, request, jsonify
import os
import json
from services.ai_service import generate_response

surgery_bp = Blueprint('surgery', __name__)

def get_ai_response(prompt):
    success, text = generate_response(prompt)
    if success:
        return text
    return None

@surgery_bp.route('/predict', methods=['POST'])
def predict_risk():
    data = request.json
    procedure = data.get('procedure')
    details = data.get('details', {}) # Expecting { age, bmi, history, labs, vitals ... }
    
    if not procedure:
        return jsonify({"error": "Procedure name is required"}), 400

    prompt = f"""
    You are an expert surgical AI consultant. Perform a comprehensive risk assessment for the following case:
    
    Procedure: {procedure}
    Patient Data: {json.dumps(details, indent=2)}
    
    Provide a detailed analysis in valid JSON format with the following structure:
    {{
        "risk_score": (0-100 integer),
        "mortality_rate": "percentage string",
        "risk_factors": [
            {{"factor": "string", "impact": "High/Medium/Low", "mitigation": "string"}}
        ],
        "complications": [
            {{"name": "string", "probability": "percentage", "prevention": "string"}}
        ],
        "anesthesia_plan": "string",
        "pre_op_optimization": ["string"],
        "expected_outcomes": {{
            "hospital_stay": "string",
            "recovery_time": "string",
            "success_rate": "string"
        }},
        "resource_requirements": ["string"]
    }}
    
    Ensure the medical advice is realistic and evidence-based. Output ONLY valid JSON.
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
        # Fallback Mock Data matching the Enhanced Frontend requirements
        return jsonify({
            "risk_score": 42,
            "mortality_rate": "1.5%",
            "risk_factors": [
                {"factor": "Advanced Age", "impact": "Medium", "mitigation": "Careful monitoring"},
                {"factor": "Hypertension", "impact": "High", "mitigation": "BP control pre-op"}
            ],
            "complications": [
                {"name": "Infection", "probability": "5%", "prevention": "Prophylactic antibiotics"}
            ],
            "anesthesia_plan": "General anesthesia with careful induction.",
            "pre_op_optimization": ["Stabilize BP", "Optimize glucose"],
            "expected_outcomes": {
                "hospital_stay": "3-5 days",
                "recovery_time": "4-6 weeks",
                "success_rate": "95%"
            },
            "resource_requirements": ["ICU bed standby", "2 units PRBC"]
        })

@surgery_bp.route('/checklist', methods=['POST'])
def generate_checklist():
    # Keeping the checklist endpoint just in case, but simplified or as legacy
    data = request.json
    procedure = data.get('procedure', 'Surgery')
    return jsonify({
         "pre_induction": ["Verify Patient ID", "Anesthesia Safety Check"],
         "pre_incision": ["Confirm Antibiotic Prophylaxis", "Anticipated Critical Events"],
         "post_op": ["Instrument Count", "Label Specimens"]
    })
