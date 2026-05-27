import os
import logging
from pymongo import MongoClient

logger = logging.getLogger(__name__)

class DatabaseConfig:
    _client = None

    @classmethod
    def get_db(cls):
        """Return a connected pymongo database instance utilizing connection pooling."""
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/medisync360")
        
        if cls._client is None:
            try:
                logger.info("Connecting to MongoDB with connection pooling...")
                # Implement connection pooling optimizations inherently provided by PyMongo
                cls._client = MongoClient(
                    mongo_uri, 
                    serverSelectionTimeoutMS=5000,
                    maxPoolSize=50,
                    minPoolSize=10
                )
                cls._client.admin.command('ping')
                logger.info("✅ MongoDB Connected Successfully")
            except Exception as e:
                logger.error(f"❌ MongoDB Connection Failed: {str(e)}")
                cls._client = None
                raise RuntimeError(f"Database cluster offline: {str(e)}")

        return cls._client.get_database()
