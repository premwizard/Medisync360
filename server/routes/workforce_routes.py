from flask import Blueprint, request, jsonify
from models_workforce import get_db
from bson.objectid import ObjectId
from datetime import datetime

workforce_bp = Blueprint('workforce', __name__)

@workforce_bp.route('/shifts', methods=['GET'])
def get_shifts():
    db = get_db()
    # Basic filters
    urgent = request.args.get('urgent')
    
    query = {"status": "Open"}
    if urgent:
        query["urgent"] = (urgent.lower() == 'true')
        
    shifts = list(db.shifts.find(query))
    
    for s in shifts:
        s['_id'] = str(s['_id'])
        # Convert dates to string for JSON
        if 'start_time' in s:
            s['start_time'] = s['start_time'].isoformat()
            
    return jsonify(shifts)

@workforce_bp.route('/shifts', methods=['POST'])
def create_shift():
    db = get_db()
    data = request.json
    
    new_shift = {
        "hospital": data.get('hospital', "City General"),
        "role": data.get('role'),
        "department": data.get('department'),
        "start_time": datetime.fromisoformat(data.get('start_time')),
        "duration": data.get('duration'),
        "rate": data.get('rate'),
        "urgent": data.get('urgent', False),
        "status": "Open"
    }
    
    result = db.shifts.insert_one(new_shift)
    return jsonify({"message": "Shift created", "id": str(result.inserted_id)}), 201

@workforce_bp.route('/shifts/apply', methods=['POST'])
def apply_shift():
    db = get_db()
    data = request.json
    
    application = {
        "shift_id": ObjectId(data['shift_id']),
        "professional_id": ObjectId(data['professional_id']),
        "timestamp": datetime.utcnow(),
        "status": "Pending"
    }
    
    db.applications.insert_one(application)
    return jsonify({"message": "Application submitted"}), 201

@workforce_bp.route('/applications', methods=['GET'])
def get_applications():
    db = get_db()
    # In a real app, filter by hospital/user. For demo, fetch all.
    applications = list(db.applications.find())
    
    # Join with Shift and Professional data
    results = []
    for app in applications:
        shift = db.shifts.find_one({"_id": app['shift_id']})
        pro = db.professionals.find_one({"_id": app['professional_id']})
        
        if shift and pro:
            results.append({
                "_id": str(app['_id']),
                "shift_role": shift.get('role'),
                "hospital": shift.get('hospital'),
                "start_time": shift.get('start_time').isoformat() if shift.get('start_time') else "N/A",
                "professional_name": pro.get('name'),
                "professional_role": pro.get('role'),
                "status": app.get('status')
            })
    
    return jsonify(results)

@workforce_bp.route('/credentials/verify', methods=['POST'])
def verify_credential():
    data = request.json
    license_id = data.get('license_id')
    
    # Mock Verification Logic
    if not license_id:
        return jsonify({"valid": False, "message": "License ID required"}), 400
        
    # Simulate a check against a database
    if license_id.startswith("RN"):
        return jsonify({
            "valid": True, 
            "provider": "State Nursing Board", 
            "status": "Active",
            "expiration": "2026-12-31"
        })
    else:
        return jsonify({
            "valid": False, 
            "message": "License not found or invalid format (Try 'RN123')"
        })
