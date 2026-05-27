import logging
import traceback
from datetime import datetime
from bson.objectid import ObjectId
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from models import get_db

logger = logging.getLogger(__name__)

auth_bp = Blueprint('auth', __name__)

def safe_json_parse():
    """Safely parse JSON from request."""
    try:
        data = request.get_json(silent=True)
        # Log the request data for debugging, but be careful with passwords
        clean_data = {k: (v if k != 'password' else '***') for k, v in data.items()} if data else None
        logger.info(f"Request data: {clean_data}")
        
        if data is None:
            return None, "Invalid or missing JSON body"
        return data, None
    except Exception as e:
        logger.error(f"Failed to parse JSON: {str(e)}")
        return None, "Failed to parse JSON"

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        db = get_db()
        data, error = safe_json_parse()
        if error:
            return jsonify({"message": error}), 400

        email = data.get('email', '').strip()
        password = data.get('password', '')
        name = data.get('name', '').strip()
        role = str(data.get('role', 'doctor')).lower().strip()

        # Validation
        if not email or "@" not in email:
            return jsonify({"message": "Valid email is required"}), 400
        if not password or len(password) < 6:
            return jsonify({"message": "Password must be at least 6 characters long"}), 400
        if not name:
            return jsonify({"message": "Name is required"}), 400
        if role not in ['doctor', 'nurse', 'admin']:
            role = 'doctor'

        # Check for existing user
        try:
            if db.users.find_one({"email": email}):
                return jsonify({"message": "User already exists"}), 400
        except Exception as db_err:
            logger.error(f"Database error during registration check: {traceback.format_exc()}")
            return jsonify({"message": "Database connection error"}), 500

        hashed_password = generate_password_hash(password)

        profile = {
            "specialization": "",
            "department": "",
            "experience": "",
            "licenseNumber": "",
            "hospital": "",
            "shift": "",
            "phone": "",
            "bio": ""
        }

        new_user = {
            "name": name,
            "email": email,
            "password": hashed_password,
            "role": role,
            "profile": profile,
            "createdAt": datetime.utcnow()
        }

        db.users.insert_one(new_user)
        return jsonify({"message": "User registered successfully"}), 201

    except Exception as e:
        logger.error(f"Error in register: {traceback.format_exc()}")
        return jsonify({"message": "Internal server error", "details": str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        db = get_db()
        data, error = safe_json_parse()
        if error:
            return jsonify({"message": error}), 400

        email = data.get('email', '').strip()
        password = data.get('password', '')

        if not email or not password:
            return jsonify({"message": "Email and password are required"}), 400

        try:
            user = db.users.find_one({"email": email})
        except Exception as db_err:
            logger.error(f"Database error during login: {traceback.format_exc()}")
            return jsonify({"message": "Database connection error"}), 500

        if user and check_password_hash(user.get('password', ''), password):
            # Ensure _id and role exist
            user_id = str(user.get('_id'))
            user_role = user.get('role', 'doctor')
            
            access_token = create_access_token(identity={"id": user_id, "role": user_role})
            return jsonify({
                "access_token": access_token,
                "user": {
                    "id": user_id,
                    "name": user.get('name'),
                    "email": user.get('email'),
                    "role": user_role
                }
            }), 200

        return jsonify({"message": "Invalid email or password"}), 401

    except Exception as e:
        logger.error(f"Error during login: {traceback.format_exc()}")
        return jsonify({"message": "Internal server error", "details": str(e)}), 500

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    try:
        db = get_db()
        user_identity = get_jwt_identity()
        if not user_identity or 'id' not in user_identity:
            return jsonify({"message": "Invalid token identity"}), 401
            
        user_id = user_identity['id']

        try:
            user = db.users.find_one({"_id": ObjectId(user_id)}, {"password": 0})
        except Exception as db_err:
            logger.error(f"Database error fetching profile: {traceback.format_exc()}")
            return jsonify({"message": "Database error"}), 500
            
        if not user:
            return jsonify({"message": "User not found"}), 404

        user['_id'] = str(user['_id'])
        return jsonify(user), 200

    except Exception as e:
        logger.error(f"Error fetching profile: {traceback.format_exc()}")
        return jsonify({"message": "Internal server error"}), 500

@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    try:
        db = get_db()
        user_identity = get_jwt_identity()
        if not user_identity or 'id' not in user_identity:
            return jsonify({"message": "Invalid token identity"}), 401
            
        user_id = user_identity['id']
        user_role = user_identity.get('role', 'doctor')

        data, error = safe_json_parse()
        if error:
            return jsonify({"message": error}), 400

        update_data = {}

        if 'name' in data:
            update_data['name'] = data['name'].strip()

        if 'profile' in data:
            profile_data = data['profile']
            if not isinstance(profile_data, dict):
                return jsonify({"message": "Profile must be an object"}), 400

            allowed_fields = ["phone", "bio"]
            if user_role == 'doctor':
                allowed_fields += ["specialization", "experience", "licenseNumber", "hospital", "status"]
            elif user_role == 'nurse':
                allowed_fields += ["department", "shift", "experience", "assignedWard"]

            filtered_profile = {k: v for k, v in profile_data.items() if k in allowed_fields}

            try:
                user = db.users.find_one({"_id": ObjectId(user_id)})
                if not user:
                    return jsonify({"message": "User not found"}), 404
                
                current_profile = user.get('profile', {})
                current_profile.update(filtered_profile)
                update_data['profile'] = current_profile
            except Exception as db_err:
                logger.error(f"Database error during profile update check: {traceback.format_exc()}")
                return jsonify({"message": "Database error"}), 500

        if not update_data:
            return jsonify({"message": "No valid fields to update"}), 400

        try:
            db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
        except Exception as db_err:
             logger.error(f"Database error during update: {traceback.format_exc()}")
             return jsonify({"message": "Failed to update profile"}), 500
             
        return jsonify({"message": "Profile updated successfully"}), 200

    except Exception as e:
        logger.error(f"Error updating profile: {traceback.format_exc()}")
        return jsonify({"message": "Internal server error"}), 500

