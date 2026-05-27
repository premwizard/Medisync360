from flask import Blueprint, request, jsonify
from models import get_db
from bson.objectid import ObjectId
from datetime import datetime

collaboration_bp = Blueprint('collaboration', __name__)

@collaboration_bp.route('/messages', methods=['POST'])
def send_message():
    db = get_db()
    data = request.json
    
    required = ['sender_id', 'receiver_id', 'content']
    if not all(k in data for k in required):
        return jsonify({"error": "Missing fields"}), 400
        
    message = {
        "sender_id": ObjectId(data['sender_id']),
        "receiver_id": ObjectId(data['receiver_id']),
        "content": data['content'],
        "timestamp": datetime.utcnow(),
        "read": False
    }
    
    result = db.messages.insert_one(message)
    return jsonify({"message": "Sent", "id": str(result.inserted_id)}), 201

@collaboration_bp.route('/messages/<user_id>/<other_user_id>', methods=['GET'])
def get_conversation(user_id, other_user_id):
    db = get_db()
    
    query = {
        "$or": [
            {"sender_id": ObjectId(user_id), "receiver_id": ObjectId(other_user_id)},
            {"sender_id": ObjectId(other_user_id), "receiver_id": ObjectId(user_id)}
        ]
    }
    
    messages = list(db.messages.find(query).sort("timestamp", 1))
    
    for m in messages:
        m['_id'] = str(m['_id'])
        m['sender_id'] = str(m['sender_id'])
        m['receiver_id'] = str(m['receiver_id'])
    
    return jsonify(messages)
