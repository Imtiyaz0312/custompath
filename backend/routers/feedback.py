"""
routers/feedback.py
====================
POST /api/feedback                    — saves feedback to MongoDB
POST /api/leads/profile               — saves unpaid profile lead to MongoDB
POST /api/leads/profile/update-status — updates paid profile lead to MongoDB
POST /api/leads/user                  — saves unpaid user to MongoDB
POST /api/leads/user/update-status    — updates paid user to MongoDB
"""
import logging
from datetime import datetime, timezone, timedelta
from typing import Optional, Dict, Any

from fastapi import APIRouter
from pydantic import BaseModel

from services.db import (
    get_feedback_collection,
    get_profile_leads_collection,
    get_user_leads_collection
)

router = APIRouter()
logger = logging.getLogger(__name__)

# Define IST (UTC + 5:30)
IST = timezone(timedelta(hours=5, minutes=30))

def get_ist_timestamp() -> str:
    return datetime.now(IST).strftime("%Y-%m-%d %I:%M:%S %p")

# ── Feedback ──────────────────────────────────────────────────────────────────
class FeedbackRequest(BaseModel):
    licence_key:           Optional[str]       = None
    feedback:              str
    rating:                int
    profile:               Dict[str, Any]
    download_timestamp:    Optional[str]       = None
    generation_timestamp:  Optional[str]       = None

@router.post("/feedback")
async def save_feedback(data: FeedbackRequest):
    ts = get_ist_timestamp()

    feedback_doc = {
        "licence_key":          data.licence_key,
        "feedback":             data.feedback,
        "rating":               data.rating,
        "profile":              data.profile,
        "timestamp":            ts,
        "download_timestamp":   data.download_timestamp,
        "generation_timestamp": data.generation_timestamp,
    }
    get_feedback_collection().insert_one(feedback_doc)
    return {"success": True, "message": "Feedback saved successfully"}


# ── Profile Leads ─────────────────────────────────────────────────────────────
class ProfileLeadReq(BaseModel):
    profile: Dict[str, Any]
    licence_key: Optional[str] = None
    payment: bool = False

class ProfileLeadUpdateReq(BaseModel):
    licence_key: str
    profile: Dict[str, Any]  # ✅ Keeping this to catch the incoming profile dict from frontend
    payment: bool = True

@router.post("/leads/profile")
async def track_profile_lead(data: ProfileLeadReq):
    ts = get_ist_timestamp()

    lead_doc = {
        "licence_key": data.licence_key or "",
        "payment":     data.payment,
        "profile":     data.profile,
        "created_at":  ts,
        "updated_at":  ts,
    }
    get_profile_leads_collection().insert_one(lead_doc)
    return {"success": True}

@router.post("/leads/profile/update-status")
async def update_profile_lead(data: ProfileLeadUpdateReq):
    ts = get_ist_timestamp()
    lead_id = data.profile.get("lead_id")

    if not lead_id:
        return {"success": False, "error": "Missing lead_id"}

    updated_doc = get_profile_leads_collection().find_one_and_update(
        {"profile.lead_id": lead_id}, 
        {"$set": {
            "payment": data.payment, 
            "licence_key": data.licence_key, 
            "updated_at": ts
        }},
        return_document=True
    )

    if updated_doc:
        return {"success": True}
    return {"success": False, "error": "Lead not found"}


# ── User Leads ────────────────────────────────────────────────────────────────
class UserLeadReq(BaseModel):
    user: Dict[str, Any]
    paid_user: bool = False

class UserLeadUpdateReq(BaseModel):
    email: str
    paid_user: bool = True

@router.post("/leads/user")
async def track_user_lead(data: UserLeadReq):
    ts = get_ist_timestamp()

    user_doc = {
        "email":      data.user.get("email", ""),
        "name":       data.user.get("name", ""),
        "age":        data.user.get("age", ""),
        "occupation": data.user.get("occupation", ""),
        "paid_user":  data.paid_user,
        "created_at": ts,
        "updated_at": ts,
    }
    get_user_leads_collection().insert_one(user_doc)
    return {"success": True}

@router.post("/leads/user/update-status")
async def update_user_lead(data: UserLeadUpdateReq):
    ts = get_ist_timestamp()

    updated_doc = get_user_leads_collection().find_one_and_update(
        {"email": data.email},
        {"$set": {"paid_user": data.paid_user, "updated_at": ts}},
        return_document=True
    )

    if updated_doc:
        return {"success": True}
    return {"success": False, "error": "User not found"}