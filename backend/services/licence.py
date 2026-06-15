"""
Licence key service
====================
- generate_key()        → creates a new key document in MongoDB
- validate_key(key)     → checks key is valid + has uses remaining
- consume_key(key)      → decrements remaining_generations by 1
- get_key_status(key)   → returns current status of a key
"""
import os
import random
import string
from datetime import datetime, timedelta
from services.db import get_keys_collection

GENERATIONS_PER_KEY = int(os.getenv("GENERATIONS_PER_KEY", "3"))
KEY_EXPIRY_DAYS     = int(os.getenv("KEY_EXPIRY_DAYS", "30"))


def _random_segment(n=4):
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=n))


def generate_licence_key(payment_id: str, email: str = "") -> dict:
    """
    Creates a new licence key tied to a Razorpay payment ID.
    Returns the created document.
    """
    key = f"PATH-{_random_segment()}-{_random_segment()}"
    now = datetime.utcnow()

    doc = {
        "licence_key":              key,
        "payment_id":               payment_id,
        "email":                    email,
        "remaining_generations":    GENERATIONS_PER_KEY,
        "total_generations":        GENERATIONS_PER_KEY,
        "created_at":               now,
        "expires_at":               now + timedelta(days=KEY_EXPIRY_DAYS),
        "active":                   True,
    }

    get_keys_collection().insert_one(doc)
    doc.pop("_id", None)
    return doc


def validate_key(key: str) -> tuple[bool, str]:
    """
    Returns (is_valid: bool, reason: str)
    """
    col = get_keys_collection()
    doc = col.find_one({"licence_key": key})

    if not doc:
        return False, "Invalid key. Please check and try again."

    if not doc.get("active", False):
        return False, "This key has been deactivated."

    if doc.get("remaining_generations", 0) <= 0:
        return False, "This key has been fully used. Please purchase a new key."

    if datetime.utcnow() > doc["expires_at"]:
        col.update_one({"licence_key": key}, {"$set": {"active": False}})
        return False, "This key has expired. Please purchase a new key."

    return True, "OK"


def consume_key(key: str) -> dict:
    """
    Decrements remaining_generations by 1.
    Returns updated document.
    Raises ValueError if key invalid.
    """
    valid, reason = validate_key(key)
    if not valid:
        raise ValueError(reason)

    col = get_keys_collection()
    result = col.find_one_and_update(
        {"licence_key": key, "remaining_generations": {"$gt": 0}},
        {"$inc": {"remaining_generations": -1}},
        return_document=True,
    )

    if not result:
        raise ValueError("Key could not be consumed. Please try again.")

    # Auto-deactivate when exhausted
    if result["remaining_generations"] <= 0:
        col.update_one({"licence_key": key}, {"$set": {"active": False}})

    result.pop("_id", None)
    return result


def get_key_status(key: str) -> dict | None:
    """
    Returns key status dict or None if not found.
    """
    doc = get_keys_collection().find_one({"licence_key": key})
    if not doc:
        return None
    doc.pop("_id", None)
    # Convert datetimes to strings for JSON
    doc["created_at"] = doc["created_at"].isoformat()
    doc["expires_at"] = doc["expires_at"].isoformat()
    return doc
