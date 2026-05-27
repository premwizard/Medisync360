from config.db import DatabaseConfig
import logging
from pymongo import ASCENDING, DESCENDING

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def init_db_indexes():
    """Initializes MongoDB indexes for optimized query performance on patient telemetry."""
    try:
        db = DatabaseConfig.get_db()
        
        # 1. Patient Events Collection Indexes
        logger.info("Initializing indexes for 'patient_events' collection...")
        db.patient_events.create_index([("patient_id", ASCENDING), ("created_at", DESCENDING)])
        db.patient_events.create_index([("event_type", ASCENDING)])
        db.patient_events.create_index([("patient_id", ASCENDING), ("event_type", ASCENDING)])
        db.patient_events.create_index([("patient_id", ASCENDING), ("severity", ASCENDING), ("flagged", ASCENDING)])
        db.patient_events.create_index([("flagged", ASCENDING), ("created_at", DESCENDING)])
        
        # 2. Audit Logs Collection Indexes
        logger.info("Initializing indexes for 'audit_logs' collection...")
        db.audit_logs.create_index([("target_id", ASCENDING)])
        db.audit_logs.create_index([("created_at", DESCENDING)])
        
        logger.info("✅ Database indexes initialized successfully.")
    except Exception as e:
        logger.error(f"❌ Failed to initialize indexes: {e}")

if __name__ == "__main__":
    init_db_indexes()
