import os
import logging
from dotenv import load_dotenv
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError

load_dotenv()
logger = logging.getLogger(__name__)

_client = None
_db = None

def get_db():
    global _client, _db
    
    if _db is not None:
        return _db
    
    mongo_uri = os.getenv("MONGO_URI")
    
    if not mongo_uri:
        logger.error("MONGO_URI environment variable is not set!")
        raise RuntimeError("MONGO_URI is not configured. Check your .env file.")
    
    try:
        _client = MongoClient(
            mongo_uri,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=5000,
            socketTimeoutMS=5000,
            maxPoolSize=50,
            minPoolSize=5
        )
        # Force connection test immediately
        _client.admin.command('ping')
        _db = _client.get_database()
        logger.info(f"MongoDB connected successfully: {_db.name}")
        return _db
        
    except ServerSelectionTimeoutError as e:
        logger.error(f"MongoDB connection timeout: {str(e)}")
        logger.error("Check: Is MongoDB running? Is MONGO_URI correct? Is IP whitelisted on Atlas?")
        raise RuntimeError(f"Cannot connect to MongoDB: {str(e)}")
        
    except ConnectionFailure as e:
        logger.error(f"MongoDB connection failed: {str(e)}")
        raise RuntimeError(f"MongoDB connection failed: {str(e)}")
        
    except Exception as e:
        logger.error(f"Unexpected database error: {str(e)}")
        raise RuntimeError(f"Database error: {str(e)}")
