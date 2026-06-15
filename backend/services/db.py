"""
MongoDB connection — singleton client.
Reads MONGODB_URI from environment.
"""
import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

_client = None

def get_db():
    global _client
    if _client is None:
        uri = os.getenv("MONGODB_URI")
        if not uri:
            raise RuntimeError("MONGODB_URI not set in environment")
        _client = MongoClient(uri)
    db_name = os.getenv("MONGODB_DB", "CustomPath")
    return _client[db_name]

def get_keys_collection():
    return get_db()["licence_keys"]

def get_payments_collection():
    return get_db()["payments"]

def get_coupons_collection():
    return get_db()["coupons"]
    
def get_feedback_collection():
    return get_db()["feedbacks"]

# New collections according to schemas
def get_profile_leads_collection():
    return get_db()["profile_lead"]

def get_user_leads_collection():
    return get_db()["user_lead"]