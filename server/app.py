import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
# import google.generativeai as genai (DEPRECATED)
import logging
import traceback
from middleware.error_handler import register_error_handlers
from middleware.request_logger import setup_request_logging

load_dotenv()

from flask_jwt_extended import JWTManager
from routes.auth_routes import auth_bp

app = Flask(__name__)
# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Enable CORS for all routes under /api/ with full support
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:5174",
            "http://127.0.0.1:5174",
            "http://localhost:5175",
            "http://127.0.0.1:5175"
        ],
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"],
        "supports_credentials": True
    }
})

# JWT Configuration
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "medisync360_secret_key")
# Ensure JWT identity is serializable
app.config["JWT_TOKEN_LOCATION"] = ["headers"]
jwt = JWTManager(app)

# AI configuration managed in services/ai_service.py

@app.route('/')
def health_check():
    return jsonify({"status": "healthy", "service": "MediSync360 Backend"})

@app.route('/api/debug/db')
def db_check():
    try:
        from models import get_db
        db = get_db()
        db.command('ping')
        return jsonify({
            "status": "connected",
            "database": db.name,
            "collections": db.list_collection_names()
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error", 
            "message": str(e)
        }), 500

# Attach modular middleware
register_error_handlers(app)
setup_request_logging(app)

app.register_blueprint(auth_bp, url_prefix='/api/auth')
from routes.patient_routes import patient_bp, patients_bp
from routes.collaboration_routes import collaboration_bp
from routes.ai_routes import ai_bp
from routes.workforce_routes import workforce_bp
from routes.interop_routes import interop_bp
from routes.surgery_routes import surgery_bp
from routes.sustainability_routes import sustainability_bp
from routes.holocare_routes import holocare_bp
from routes.clinical_routes import clinical_bp

app.register_blueprint(patient_bp, url_prefix='/api/patient')
app.register_blueprint(patients_bp, url_prefix='/api/patients')
app.register_blueprint(collaboration_bp, url_prefix='/api/collaboration')
app.register_blueprint(ai_bp, url_prefix='/api/ai')
app.register_blueprint(workforce_bp, url_prefix='/api/workforce')
app.register_blueprint(interop_bp, url_prefix='/api/interop')
app.register_blueprint(surgery_bp, url_prefix='/api/surgery')
app.register_blueprint(sustainability_bp, url_prefix='/api/sustainability')
app.register_blueprint(holocare_bp, url_prefix='/api/holocare')
app.register_blueprint(clinical_bp, url_prefix='/api/clinical')

if __name__ == '__main__':
    app.run(debug=True, port=5000)
