from flask import Blueprint, request, jsonify
import os
import json
import time
from services.ai_service import generate_response

interop_bp = Blueprint('interop', __name__)

# Mock Data for HIE
exchange_requests = []

def get_ai_response(prompt):
    success, text = generate_response(prompt)
    if success:
        return text
    return None

@interop_bp.route('/standardize', methods=['POST'])
def standardize_data():
    data = request.json
    raw_text = data.get('text', '')
    
    if not raw_text:
        return jsonify({"error": "No text provided"}), 400

    prompt = f"""
    You are a medical data interoperability expert. Convert the following unstructured clinical text into a structured JSON format 
    that resembles a simplified FHIR (Fast Healthcare Interoperability Resources) Patient resource or ClinicalImpression.
    
    Extract: Patient Name, Condition, Medications, Allergies, and Vitals if present.
    
    Input Text:
    "{raw_text}"
    
    Output ONLY valid JSON.
    """
    
    ai_response = get_ai_response(prompt)
    
    if ai_response:
        try:
            # Clean up potential markdown formatting from AI
            cleaned_json = ai_response.replace('```json', '').replace('```', '').strip()
            structured_data = json.loads(cleaned_json)
            return jsonify(structured_data)
        except json.JSONDecodeError:
             return jsonify({
                "resourceType": "Error",
                "issue": "AI returned invalid JSON",
                "raw_output": ai_response
            }), 500
    else:
        # Mock Response if API fails or no key
        return jsonify({
            "resourceType": "Patient",
            "name": [{"family": "Doe", "given": ["John"]}],
            "gender": "male",
            "birthDate": "1980-01-01",
            "managingOrganization": {"display": "MediSync Local"},
            "note": "AI Unavailable - Mock Data"
        })

@interop_bp.route('/exchange', methods=['POST'])
def exchange_data():
    data = request.json
    target_node = data.get('target', 'Hospital B')
    payload = data.get('payload', {})
    
    # Simulate processing delay
    time.sleep(1)
    
    request_id = f"REQ-{int(time.time())}"
    exchange_requests.append({
        "id": request_id,
        "from": "Current Node",
        "to": target_node,
        "status": "Pending",
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    })
    
    return jsonify({
        "status": "success", 
        "message": f"Data packet sent to {target_node}",
        "transaction_id": request_id
    })

@interop_bp.route('/requests', methods=['GET'])
def get_requests():
    return jsonify(exchange_requests)
