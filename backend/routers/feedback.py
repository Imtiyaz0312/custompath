"""
routers/feedback.py
====================
POST /api/feedback                    — saves feedback to MongoDB + Sheets 1
POST /api/leads/profile               — saves unpaid profile lead + Sheets 1
POST /api/leads/profile/update-status — updates paid profile lead + Sheets 1
POST /api/leads/user                  — saves unpaid user + Sheets 2
POST /api/leads/user/update-status    — updates paid user + Sheets 2
"""
import os
import logging
import httpx
from datetime import datetime
from typing import Optional, Dict, Any

from fastapi import APIRouter, BackgroundTasks
from pydantic import BaseModel

from services.db import (
    get_feedback_collection,
    get_profile_leads_collection,
    get_user_leads_collection
)

router = APIRouter()
logger = logging.getLogger(__name__)

# Two separate sheets URLs (Add these to your .env file)
SHEETS_URL_1 = os.getenv("SHEETS_URL_1", os.getenv("SHEETS_WEBHOOK_URL", ""))
SHEETS_URL_2 = os.getenv("SHEETS_URL_2", "")


# ── Sheets helper (always runs in background) ─────────────────────────────────
def _send_to_sheets_sync(webhook_url: str, event: str, payload: dict):
    """
    Synchronous fire-and-forget called from BackgroundTasks.
    """
    if not webhook_url:
        return
    try:
        with httpx.Client(timeout=10) as client:
            client.post(webhook_url, json={"event": event, **payload})
    except Exception as e:
        logger.warning("Sheets webhook failed (%s): %s", event, e)


# ── Feedback (Untouched) ──────────────────────────────────────────────────────
class FeedbackRequest(BaseModel):
    licence_key:           Optional[str]       = None
    feedback:              str
    rating:                int
    profile:               Dict[str, Any]
    timestamp:             Optional[str]       = None
    download_timestamp:    Optional[str]       = None
    generation_timestamp:  Optional[str]       = None


@router.post("/feedback")
async def save_feedback(data: FeedbackRequest, background_tasks: BackgroundTasks):
    ts = data.timestamp or datetime.utcnow().isoformat()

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

    background_tasks.add_task(
        _send_to_sheets_sync,
        SHEETS_URL_1,
        "feedback",
        {
            "timestamp":   ts,
            "licence_key": data.licence_key or "",
            "name":        data.profile.get("name", ""),
            "rating":      data.rating,
            "feedback":    data.feedback,
        },
    )

    return {"success": True, "message": "Feedback saved successfully"}


# ── Profile Leads (Sheet 2 & 3 logic) ─────────────────────────────────────────

class ProfileLeadReq(BaseModel):
    profile: Dict[str, Any]
    licence_key: Optional[str] = None
    payment: bool = False
    timestamp: Optional[str] = None

class ProfileLeadUpdateReq(BaseModel):
    licence_key: str
    payment: bool = True
    timestamp: Optional[str] = None


@router.post("/leads/profile")
async def track_profile_lead(data: ProfileLeadReq, background_tasks: BackgroundTasks):
    ts = data.timestamp or datetime.utcnow().isoformat()

    # 1. Insert new profile lead
    lead_doc = {
        "licence_key": data.licence_key or "",
        "payment":     data.payment,
        "profile":     data.profile,
        "created_at":  ts,
        "updated_at":  ts,
    }
    get_profile_leads_collection().insert_one(lead_doc)

    # 2. Fire to Sheet 1
    background_tasks.add_task(
        _send_to_sheets_sync,
        SHEETS_URL_1,
        "lead_unpaid",
        {
            "timestamp": ts,
            "profile": data.profile,
            "licence_key": data.licence_key or "",
        }
    )
    return {"success": True}


@router.post("/leads/profile/update-status")
async def update_profile_lead(data: ProfileLeadUpdateReq, background_tasks: BackgroundTasks):
    ts = data.timestamp or datetime.utcnow().isoformat()

    # 1. Find the document and update payment status to True
    updated_doc = get_profile_leads_collection().find_one_and_update(
        {"licence_key": data.licence_key},
        {"$set": {"payment": data.payment, "updated_at": ts}},
        return_document=True
    )

    # 2. Fire to Sheet 1 (Sends them to the "Paid" sheet)
    if updated_doc:
        background_tasks.add_task(
            _send_to_sheets_sync,
            SHEETS_URL_1,
            "lead_paid",
            {
                "timestamp": ts,
                "profile": updated_doc.get("profile", {}),
                "licence_key": data.licence_key,
            }
        )
    return {"success": True}


# ── User Leads (Sheet 4 & 5 logic) ────────────────────────────────────────────

class UserLeadReq(BaseModel):
    user: Dict[str, Any]
    paid_user: bool = False
    timestamp: Optional[str] = None

class UserLeadUpdateReq(BaseModel):
    email: str
    paid_user: bool = True
    timestamp: Optional[str] = None


@router.post("/leads/user")
async def track_user_lead(data: UserLeadReq, background_tasks: BackgroundTasks):
    ts = data.timestamp or datetime.utcnow().isoformat()

    # 1. Insert new user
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

    # 2. Fire to Sheet 2
    background_tasks.add_task(
        _send_to_sheets_sync,
        SHEETS_URL_2,
        "user_unpaid",
        {
            "timestamp": ts,
            "user": data.user,
        }
    )
    return {"success": True}


@router.post("/leads/user/update-status")
async def update_user_lead(data: UserLeadUpdateReq, background_tasks: BackgroundTasks):
    ts = data.timestamp or datetime.utcnow().isoformat()

    # 1. Update user payment status to True
    updated_doc = get_user_leads_collection().find_one_and_update(
        {"email": data.email},
        {"$set": {"paid_user": data.paid_user, "updated_at": ts}},
        return_document=True
    )

    # 2. Fire to Sheet 2 (Sends them to the "Paid" sheet)
    if updated_doc:
        background_tasks.add_task(
            _send_to_sheets_sync,
            SHEETS_URL_2,
            "user_paid",
            {
                "timestamp": ts,
                "user": {
                    "email": updated_doc.get("email", ""),
                    "name": updated_doc.get("name", ""),
                    "age": updated_doc.get("age", ""),
                    "occupation": updated_doc.get("occupation", ""),
                }
            }
        )
    return {"success": True}