from flask import Blueprint, request, jsonify
import os
import json
from services.ai_service import generate_response

sustainability_bp = Blueprint('sustainability', __name__)

def get_ai_response(prompt):
    success, text = generate_response(prompt)
    if success:
        return text
    return None

@sustainability_bp.route('/classify', methods=['POST'])
def classify_waste():
    data = request.json
    description = data.get('description', '')
    
    if not description:
        return jsonify({"error": "Waste description is required"}), 400

    prompt = f"""
    You are an expert in medical waste management and sustainability. Classify the following waste item and provide disposal instructions.
    
    Item Description: "{description}"
    
    Classify into one of these categories: 
    - "Biohazard" (Red Bag)
    - "Sharps" (Sharps Container)
    - "Chemotherapy" (Yellow Bag)
    - "Pharmaceutical" (Blue Bin)
    - "Recyclable" (Green Bin)
    - "General Waste" (Black/Clear Bag)
    
    Provide the output in valid JSON with keys:
    - "category": (The classification)
    - "bin_color": (Color of the bin)
    - "instructions": (Specific handling instructions)
    - "recyclable": (true/false)
    
    Output ONLY valid JSON.
    """
    
    ai_response = get_ai_response(prompt)
    
    if ai_response:
        try:
            cleaned_json = ai_response.replace('```json', '').replace('```', '').strip()
            result = json.loads(cleaned_json)
            return jsonify(result)
        except json.JSONDecodeError:
             return jsonify({
                "category": "Unknown",
                "bin_color": "Evaluate",
                "instructions": "AI response was unclear. Treat as potentially hazardous.",
                "recyclable": False
            })
    else:
        # Mock Response
        return jsonify({
            "category": "Biohazard",
            "bin_color": "Red",
            "instructions": "Place in red biohazard bag. Do not compress.",
            "recyclable": False
        })

@sustainability_bp.route('/stats', methods=['GET'])
def get_stats():
    # Mock Analytics Data
    return jsonify({
        "carbon_footprint_saved": "1,250 kg CO2",
        "waste_diverted": "450 kg",
        "recycling_rate": "38%",
        "energy_efficiency_score": "A-",
        "monthly_trend": [
            {"month": "Jan", "waste": 500, "recycled": 150},
            {"month": "Feb", "waste": 480, "recycled": 180},
            {"month": "Mar", "waste": 450, "recycled": 200}
        ]
    })
