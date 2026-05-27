from flask import Blueprint, jsonify, request
from models import get_db
from bson.objectid import ObjectId
from utils.api_response import success_response, error_response
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import logging
import time
import os
import json
from services.ai_service import generate_response

logger = logging.getLogger(__name__)

patient_bp = Blueprint('patient', __name__)
patients_bp = Blueprint('patients', __name__)

# Simple in-memory cache for insights
insights_cache = {}

@patient_bp.route('/<patient_id>/timeline', methods=['GET'])
def get_patient_timeline(patient_id):
    """Legacy route for patient timeline, fetching from treatments."""
    db = get_db()
    try:
        if not ObjectId.is_valid(patient_id):
            return error_response(message="Invalid Patient ID", error_code="BAD_REQUEST", status_code=400)
            
        patient = db.patients.find_one({"_id": ObjectId(patient_id)})
        if not patient:
            return error_response(message="Patient not found", error_code="NOT_FOUND", status_code=404)
            
        treatments = list(db.treatments.find({"patient_id": ObjectId(patient_id)}))
        
        timeline = []
        for t in treatments:
            t['_id'] = str(t['_id'])
            t['patient_id'] = str(t['patient_id'])
            t['doctor_id'] = str(t['doctor_id'])
            timeline.append(t)
            
        return success_response(data={
            "patient": {
                "name": patient.get('name', 'Unknown'),
                "condition": patient.get('condition', 'Unknown')
            },
            "timeline": timeline
        })
    except Exception as e:
        logger.error(f"Error fetching timeline: {e}")
        return error_response(message="Internal server error", details=str(e))

@patients_bp.route('/<patient_id>/history', methods=['GET'])
def get_patient_history(patient_id):
    """Fetch paginated history events with search and filtering capabilities."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid ID format.", error_code="NOT_FOUND", status_code=404)
    
    try:
        db = get_db()
        page = int(request.args.get('page', 1))
        limit = int(request.args.get('limit', 10))
        skip = (page - 1) * limit
        search_query = request.args.get('search', '').strip()
        event_type = request.args.get('event_type', '').strip()
        severity = request.args.get('severity', '').strip()

        query = {"patient_id": ObjectId(patient_id)}
        
        if search_query:
            query["$or"] = [
                {"title": {"$regex": search_query, "$options": "i"}},
                {"notes": {"$regex": search_query, "$options": "i"}},
                {"drug_name": {"$regex": search_query, "$options": "i"}},
                {"lab_type": {"$regex": search_query, "$options": "i"}}
            ]
        
        if event_type and event_type != 'all':
            query["event_type"] = event_type
        
        if severity and severity != 'all':
            query["severity"] = severity

        history_events = list(db.patient_events.find(query)
                             .sort("created_at", -1)
                             .skip(skip)
                             .limit(limit))
        
        total = db.patient_events.count_documents(query)
        
        # Enhanced demo fallback for empty databases
        if not history_events and page == 1 and not search_query and not event_type:
            mock_data = []
            types = ['consultation', 'medication', 'lab']
            severities = ['low', 'moderate', 'high']
            for i in range(30):
                e_type = types[i % 3]
                sev = severities[i % 3]
                mock_data.append({
                    "_id": f"mock-{i}",
                    "patient_id": patient_id,
                    "event_type": e_type,
                    "title": f"Historical {e_type.capitalize()} Node {i+1}",
                    "severity": sev,
                    "notes": f"High-fidelity clinical documentation for node {i+1}.",
                    "created_at": (datetime.utcnow() - timedelta(days=i)).isoformat() + "Z"
                })
            return success_response(data={
                "events": mock_data,
                "total": 30,
                "page": 1,
                "limit": limit
            }, message="Synthetic records retrieved.")

        for event in history_events:
            event['_id'] = str(event['_id'])
            event['patient_id'] = str(event['patient_id'])
            
        return success_response(data={
            "events": history_events,
            "total": total,
            "page": page,
            "limit": limit
        })

    except Exception as e:
        logger.error(f"Error while fetching patient history: {e}")
        return error_response(message="Failed to fetch history", details=str(e))

@patients_bp.route('/<patient_id>/export', methods=['GET'])
@jwt_required()
def export_patient_history(patient_id):
    """Export clinical history as CSV."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid ID format.")
    
    try:
        db = get_db()
        events = list(db.patient_events.find({"patient_id": ObjectId(patient_id)}).sort("created_at", -1))
        
        import csv
        import io
        from flask import make_response
        
        si = io.StringIO()
        cw = csv.DictWriter(si, fieldnames=["_id", "created_at", "event_type", "title", "severity", "notes"])
        cw.writeheader()
        
        for e in events:
            cw.writerow({
                "_id": str(e['_id']),
                "created_at": e.get('created_at'),
                "event_type": e.get('event_type'),
                "title": e.get('title'),
                "severity": e.get('severity'),
                "notes": e.get('notes')
            })
            
        output = make_response(si.getvalue())
        output.headers["Content-Disposition"] = f"attachment; filename=clinical_data_{patient_id}.csv"
        output.headers["Content-type"] = "text/csv"
        return output
    except Exception as e:
        return error_response(message="Surgical export failed.", details=str(e))

@patients_bp.route('/<patient_id>/seed', methods=['POST'])
@jwt_required()
def seed_patient_data(patient_id):
    """Seed patient with 50 realistic clinical nodes."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid patient identifier.")
        
    try:
        db = get_db()
        import random
        titles = ["Annual Checkup", "Blood Glucose Sync", "CBC Analysis", "Neuro Review"]
        new_records = []
        for i in range(50):
            e_type = random.choice(['consultation', 'medication', 'lab'])
            severity = random.choice(['low', 'moderate', 'high'])
            new_records.append({
                "patient_id": ObjectId(patient_id),
                "event_type": e_type,
                "title": random.choice(titles),
                "severity": severity,
                "flagged": severity == 'high',
                "notes": f"Diagnostic telemetry for clinical node {i+1}.",
                "created_at": (datetime.utcnow() - timedelta(days=random.randint(0, 180))).isoformat() + "Z"
            })
        db.patient_events.insert_many(new_records)
        return success_response(message="Telemetry seeding complete.")
    except Exception as e:
        return error_response(message="Seeding failure.", details=str(e))


@patients_bp.route('/<patient_id>/history', methods=['POST'])
@jwt_required()
def add_patient_history(patient_id):
    """Add a new clinical event with severity and auto-flagging."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid Patient ID", status_code=400)
    
    user_identity = get_jwt_identity()
    if user_identity.get('role') not in ['doctor', 'admin']:
        return error_response(message="Access denied.", status_code=403)

    data = request.get_json()
    if not data or not data.get('title') or not data.get('event_type'):
        return error_response(message="Title and event type required.", status_code=400)

    event_type = data.get('event_type').lower()
    
    # --- Clinical Template Validation Layer ---
    clinical_data = {}
    
    if event_type == "consultation":
        if not data.get('vitals') or not data.get('notes'):
            return error_response(message="Consultation template requires vitals and clinical notes.", status_code=400)
        clinical_data['vitals'] = data.get('vitals')
        clinical_data['notes'] = data.get('notes')

    elif event_type == "medication":
        required = ['drug_name', 'dosage', 'duration']
        if not all(data.get(field) for field in required):
            return error_response(message="Medication template requires drug_name, dosage, and duration.", status_code=400)
        for field in required: clinical_data[field] = data.get(field)

    elif event_type == "lab":
        if not data.get('lab_type') or not data.get('result_value'):
            return error_response(message="Lab template requires lab_type and result_value.", status_code=400)
        clinical_data['lab_type'] = data.get('lab_type')
        clinical_data['result_value'] = data.get('result_value')

    # 1. & 3. Severity and Auto-flagging logic
    severity = data.get('severity', 'low').lower()
    if severity not in ['low', 'moderate', 'high']:
        severity = 'low'
    
    flagged = data.get('flagged', False)
    if severity == 'high':
        flagged = True

    try:
        db = get_db()
        new_event = {
            "patient_id": ObjectId(patient_id),
            "event_type": event_type,
            "title": data.get('title'),
            "severity": severity,
            "flagged": flagged,
            "doctor_id": user_identity.get('id'),
            "created_at": datetime.utcnow().isoformat(),
            **clinical_data  # Ingest structured template data
        }
        
        # Legacy fallback for notes if not in structured data
        if 'notes' not in clinical_data:
            new_event['notes'] = data.get('notes', '')
        
        result = db.patient_events.insert_one(new_event)
        new_event['_id'] = str(result.inserted_id)
        new_event['patient_id'] = str(new_event['patient_id'])

        db.audit_logs.insert_one({
            "action": "ADD_PATIENT_HISTORY",
            "performer_id": user_identity.get('id'),
            "target_id": patient_id,
            "event_id": new_event['_id'],
            "severity": severity,
            "template": event_type,
            "created_at": datetime.utcnow()
        })

        return success_response(data=new_event, message="Clinical node synchronized.", status_code=201)
    except Exception as e:
        logger.error(f"Error adding history: {e}")
        return error_response(message="Internal sensor failure.", details=str(e))

@patients_bp.route('/<patient_id>/alerts', methods=['GET'])
@jwt_required()
def get_patient_alerts(patient_id):
    """Fetch high-priority flagged clinical alerts."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid ID format.", status_code=404)
    
    try:
        db = get_db()
        # 4. Return only flagged events, sort by date, limit last 5
        query = {"patient_id": ObjectId(patient_id), "flagged": True}
        alerts = list(db.patient_events.find(query)
                      .sort("created_at", -1)
                      .limit(5))
        
        for alert in alerts:
            alert['_id'] = str(alert['_id'])
            alert['patient_id'] = str(alert['patient_id'])
            
        return success_response(data=alerts, message="High-priority alerts retrieved.")
    except Exception as e:
        logger.error(f"Error fetching alerts: {e}")
        return error_response(message="Telemetry link failure.", details=str(e))

@patients_bp.route('/<patient_id>/insights', methods=['GET'])
@jwt_required()
def get_patient_insights(patient_id):
    """Generate AI-driven clinical insights with 5min caching."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid ID format.", status_code=400)
    
    # 4. Cache Result for 5 minutes
    now = time.time()
    if patient_id in insights_cache:
        cached_data, timestamp = insights_cache[patient_id]
        if now - timestamp < 300:
            return success_response(data=cached_data, message="Telemetry cache hit.")

    try:
        db = get_db()
        # 2. Fetch recent 20 patient_events
        events = list(db.patient_events.find({"patient_id": ObjectId(patient_id)})
                     .sort("created_at", -1)
                     .limit(20))
        
        if not events:
            return success_response(data={
                "risk_score": 0,
                "summary": "Record void. Insufficient telemetery for analysis.",
                "suggested_actions": ["Execute initial record synchronization."],
                "trend_direction": "stable"
            })

        # 3. AI Groq vs Rule-based fallback
        api_key = os.getenv("GROQ_API_KEY")
        if api_key and api_key != "YOUR_API_KEY_HERE":
            try:
                treatment_summary = "\n".join([
                    f"- {e.get('title')} ({e.get('severity', 'low')}): {e.get('notes')}"
                    for e in events
                ])
                
                prompt = f"""
                Analyze the following patient clinical history and provide high-fidelity insights in JSON format.
                History:
                {treatment_summary}
                
                Return ONLY a robust JSON object:
                {{
                    "risk_score": (integer 0-100),
                    "summary": (clinical summary string),
                    "suggested_actions": (array of actionable strings),
                    "trend_direction": ("improving" | "stable" | "declining")
                }}
                """
                
                success, ai_text = generate_response(prompt)
                
                if not success:
                    raise Exception(ai_text)

                # Extract JSON from potential markdown wrapping
                res_text = ai_text.replace('```json', '').replace('```', '').strip()
                insights = json.loads(res_text)
            except Exception as ai_err:
                logger.warning(f"AI Insight failure, falling back to heuristic: {ai_err}")
                insights = _generate_heuristic_insights(events)
        else:
            insights = _generate_heuristic_insights(events)

        insights_cache[patient_id] = (insights, now)
        return success_response(data=insights)

    except Exception as e:
        logger.error(f"Insight generator failure: {e}")
        return error_response(message="Unable to synthesize clinical trends.", details=str(e))

def _generate_heuristic_insights(events):
    """Fallback rule-based clinical engine."""
    high_count = sum(1 for e in events if e.get('severity') == 'high')
    mod_count = sum(1 for e in events if e.get('severity') == 'moderate')
    
    score = min(100, (high_count * 35) + (mod_count * 12) + 15)
    
    trend = "stable"
    if high_count >= 2:
        trend = "declining"
    elif high_count == 0 and mod_count <= 1:
        trend = "improving"
        
    return {
        "risk_score": score,
        "summary": f"Heuristic analysis of {len(events)} nodes suggests a {trend} trajectory with {high_count} critical alerts.",
        "suggested_actions": [
            "Escalate to clinical lead" if high_count > 0 else "Maintain current observation",
            "Update EHR telemetry" if score > 40 else "Routine checkup scheduled"
        ],
        "trend_direction": trend
    }

@patients_bp.route('/<patient_id>/analytics', methods=['GET'])
@jwt_required()
def get_patient_analytics(patient_id):
    """Fetch high-performance clinical analytics using aggregation pipeline."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid Patient ID", status_code=404)
    
    try:
        db = get_db()
        thirty_days_ago = (datetime.utcnow() - timedelta(days=30)).isoformat()

        # Single aggregation pass via $facet for performance
        pipeline = [
            { "$match": { "patient_id": ObjectId(patient_id) } },
            {
                "$facet": {
                    "overview": [
                        { "$group": {
                            "_id": None,
                            "total": { "$sum": 1 },
                            "high_severity": { "$sum": { "$cond": [{ "$eq": ["$severity", "high"] }, 1, 0] } },
                            "last_30": { "$sum": { "$cond": [{ "$gte": ["$created_at", thirty_days_ago] }, 1, 0] } }
                        }}
                    ],
                    "distribution": [
                        { "$group": { "_id": "$event_type", "count": { "$sum": 1 } } }
                    ]
                }
            }
        ]

        results = list(db.patient_events.aggregate(pipeline))
        data = results[0] if results else {}

        # Format overview
        overview = data.get('overview', [{}])[0]
        
        # Format distribution map
        dist_raw = data.get('distribution', [])
        distribution = { item['_id']: item['count'] for item in dist_raw }

        analytics = {
            "total_events": overview.get('total', 0),
            "high_severity_count": overview.get('high_severity', 0),
            "events_last_30_days": overview.get('last_30', 0),
            "event_distribution": {
                "consultation": distribution.get('consultation', 0),
                "lab": distribution.get('lab', 0),
                "medication": distribution.get('medication', 0),
                "other": sum(v for k, v in distribution.items() if k not in ['consultation', 'lab', 'medication', None])
            }
        }

        return success_response(data=analytics, message="Clinical analytics generated successfully.")
    except Exception as e:
        logger.error(f"Analytics engine failure: {e}")
        return error_response(message="Failure during clinical telemetry aggregation.", details=str(e))

@patients_bp.route('/<patient_id>/activity', methods=['GET'])
@jwt_required()
def get_patient_activity(patient_id):
    """Retrieve audit log activity feed for clinical surveillance."""
    if not ObjectId.is_valid(patient_id):
        return error_response(message="Invalid Patient ID", status_code=404)
    
    user_identity = get_jwt_identity()
    if user_identity.get('role') not in ['doctor', 'admin']:
        return error_response(message="Access denied. Clinician role required.", status_code=403)

    try:
        db = get_db()
        # Perform dynamic join with user registry to identify clinical performers
        pipeline = [
            { "$match": { "target_id": patient_id } },
            { "$sort": { "created_at": -1 } },
            { "$limit": 20 },
            {
                "$addFields": {
                    "performer_obj_id": { "$toObjectId": "$performer_id" }
                }
            },
            {
                "$lookup": {
                    "from": "users",
                    "localField": "performer_obj_id",
                    "foreignField": "_id",
                    "as": "performer_info"
                }
            },
            { "$unwind": { "path": "$performer_info", "preserveNullAndEmptyArrays": True } },
            {
                "$project": {
                    "_id": 1,
                    "action": 1,
                    "timestamp": "$created_at",
                    "user_name": { "$ifNull": ["$performer_info.name", "Authorized Practitioner"] },
                    "changed_fields": { "$ifNull": ["$changed_fields", {}] }
                }
            }
        ]

        logs = list(db.audit_logs.aggregate(pipeline))
        
        # Serialize identifiers and temporal nodes
        for log in logs:
            log['_id'] = str(log['_id'])
            if isinstance(log['timestamp'], datetime):
                log['timestamp'] = log['timestamp'].isoformat()

        return success_response(data=logs, message="Clinical activity feed synthesized successfully.")
    except Exception as e:
        logger.error(f"Audit telemetry failure: {e}")
        return error_response(message="Failure during clinical audit log retrieval.", details=str(e))

@patients_bp.route('/<patient_id>/history/<event_id>', methods=['DELETE'])
@jwt_required()
def delete_patient_history(patient_id, event_id):
    """Remove a clinical event from history."""
    if not ObjectId.is_valid(event_id) or not ObjectId.is_valid(patient_id):
         return error_response(message="Invalid ID format", status_code=400)
    
    user_identity = get_jwt_identity()
    if user_identity.get('role') not in ['doctor', 'admin']:
        return error_response(message="Access denied.", status_code=403)

    try:
        db = get_db()
        result = db.patient_events.delete_one({"_id": ObjectId(event_id), "patient_id": ObjectId(patient_id)})
        
        if result.deleted_count == 0:
            return error_response(message="Node not found.", status_code=404)

        db.audit_logs.insert_one({
            "action": "DELETE_PATIENT_HISTORY",
            "performer_id": user_identity.get('id'),
            "target_id": patient_id,
            "event_id": event_id,
            "created_at": datetime.utcnow()
        })

        return success_response(message="Clinical node purged.")
    except Exception as e:
        logger.error(f"Error deleting history: {e}")
        return error_response(message="System failure.", details=str(e))


