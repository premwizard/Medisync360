from pymongo import MongoClient
import os

# Helper to access workforce collections
def get_db():
    client = MongoClient(os.getenv("MONGO_URI"))
    db = client.get_default_database()
    return db

# Collections used:
# - shifts
# - professionals
# - applications
