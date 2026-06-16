"""
Payment & Licence Key Router
==============================
POST /api/payment/create-order   → creates Razorpay order
POST /api/payment/verify         → verifies payment + generates licence key
GET  /api/key/status/{key}       → returns remaining uses for a key
POST /api/key/validate           → validates key before generation
"""

import os
import hmac
import hashlib
import logging

import razorpay
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.licence import (
    generate_licence_key,
    validate_key,
    get_key_status,
)
from services.db import get_coupons_collection, get_db

logger = logging.getLogger(__name__)
router = APIRouter()

RAZORPAY_KEY_ID        = os.getenv("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET    = os.getenv("RAZORPAY_KEY_SECRET", "")

# ── Database Seeding (First Deploy Only) ──────────────────────────────────────

def initialize_db_settings():
    """
    Seeds the database with initial pricing and coupons on the very first run.
    Once 'system_initialized' is set to True, this block is permanently skipped.
    """
    settings_col = get_db()["settings"]
    
    # 1. Check the master initialization flag
    if settings_col.find_one({"_id": "system_initialized"}):
        return

    # 2. Insert Base Price
    if not settings_col.find_one({"_id": "pricing"}):
        settings_col.insert_one({
            "_id": "pricing", 
            "base_price_paise": int(os.getenv("BASE_PRICE_PAISE", "99900"))
        })

    # 3. Insert Initial Coupons
    coupons_col = get_coupons_collection()
    
    main_code = os.getenv("COUPON_CODE", "NAVEED70")
    if not coupons_col.find_one({"code": main_code}):
        coupons_col.insert_one({
            "code": main_code,
            "price_paise": int(os.getenv("COUPON_PRICE_PAISE", "29900")),
            "max_uses": int(os.getenv("COUPON_MAX_USES", "500")),
            "uses": 0
        })

    test_code = os.getenv("TEST_COUPON_CODE", "CPTEST")
    if not coupons_col.find_one({"code": test_code}):
        coupons_col.insert_one({
            "code": test_code,
            "price_paise": int(os.getenv("TEST_COUPON_PRICE_PAISE", "100")),
            "max_uses": 10,
            "uses": 0
        })

    # 4. Set the Master Flag so this NEVER runs again
    settings_col.insert_one({
        "_id": "system_initialized",
        "status": True,
        "message": "Initial coupons and pricing seeded."
    })

# Initialize DB on startup
initialize_db_settings()


# ── DB Readers ────────────────────────────────────────────────────────────────

def get_base_price() -> int:
    doc = get_db()["settings"].find_one({"_id": "pricing"})
    return doc.get("base_price_paise", 99900) if doc else 99900

def _get_coupon(code: str) -> dict:
    if not code: return None
    return get_coupons_collection().find_one({"code": code.upper()})

def _increment_coupon(code: str):
    get_coupons_collection().update_one(
        {"code": code.upper()},
        {"$inc": {"uses": 1}}
    )


# ── Schemas ───────────────────────────────────────────────────────────────────

class CreateOrderRequest(BaseModel):
    coupon: str = ""

class VerifyPaymentRequest(BaseModel):
    razorpay_order_id:   str
    razorpay_payment_id: str
    razorpay_signature:  str
    coupon:              str = ""

class CouponCheckRequest(BaseModel):
    coupon: str

class ValidateKeyRequest(BaseModel):
    licence_key: str


# ── Helpers ───────────────────────────────────────────────────────────────────

def get_razorpay_client():
    if not RAZORPAY_KEY_ID or not RAZORPAY_KEY_SECRET:
        raise RuntimeError("Razorpay keys not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.")
    return razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))


# ── Endpoints ─────────────────────────────────────────────────────────────────

@router.post("/coupon/check")
def check_coupon(body: CouponCheckRequest):
    coupon_doc = _get_coupon(body.coupon)
    if not coupon_doc:
        raise HTTPException(status_code=400, detail="Invalid coupon code.")
    
    uses = coupon_doc.get("uses", 0)
    max_uses = coupon_doc.get("max_uses", 0)
    
    if uses >= max_uses:
        raise HTTPException(status_code=400, detail="Coupon limit reached.")
        
    return {
        "valid": True, 
        "discounted_price": coupon_doc.get("price_paise"), 
        "remaining": max_uses - uses
    }

@router.post("/payment/create-order")
def create_order(body: CreateOrderRequest):
    try:
        coupon_applied = False
        price = get_base_price()
        
        if body.coupon:
            coupon_doc = _get_coupon(body.coupon)
            if coupon_doc:
                uses = coupon_doc.get("uses", 0)
                max_uses = coupon_doc.get("max_uses", 0)
                if uses < max_uses:
                    price = coupon_doc.get("price_paise")
                    coupon_applied = True

        client = get_razorpay_client()
        order = client.order.create({
            "amount":          price,
            "currency":        "INR",
            "payment_capture": 1,
            "notes":           {"coupon": body.coupon.upper() if coupon_applied else ""},
        })
        return {
            "order_id":       order["id"],
            "amount":         price,
            "currency":       "INR",
            "key_id":         RAZORPAY_KEY_ID,
            "coupon_applied": coupon_applied,
        }
    except Exception as e:
        logger.exception("Failed to create Razorpay order")
        raise HTTPException(status_code=500, detail=f"Payment order failed: {e}")


@router.post("/payment/verify")
def verify_payment(body: VerifyPaymentRequest):
    """
    Step 2 — Called after Razorpay payment success.
    Verifies signature → generates licence key → returns it.
    """
    try:
        # Verify Razorpay signature
        msg = f"{body.razorpay_order_id}|{body.razorpay_payment_id}"
        expected = hmac.new(
            RAZORPAY_KEY_SECRET.encode(),
            msg.encode(),
            hashlib.sha256,
        ).hexdigest()

        if not hmac.compare_digest(expected, body.razorpay_signature):
            raise HTTPException(status_code=400, detail="Payment verification failed. Invalid signature.")

        # Increment coupon if used
        if body.coupon:
            coupon_doc = _get_coupon(body.coupon)
            if coupon_doc and coupon_doc.get("uses", 0) < coupon_doc.get("max_uses", 0):
                _increment_coupon(body.coupon)

        # Generate licence key
        key_doc = generate_licence_key(
            payment_id=body.razorpay_payment_id,
            email="",
        )

        logger.info("Licence key generated: %s for payment %s", key_doc["licence_key"], body.razorpay_payment_id)

        return {
            "success":     True,
            "licence_key": key_doc["licence_key"],
            "remaining":   key_doc["remaining_generations"],
            "expires_at":  key_doc["expires_at"].isoformat(),
            "message":     f"Payment successful! Your key: {key_doc['licence_key']}",
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Payment verification failed")
        raise HTTPException(status_code=500, detail=f"Verification failed: {e}")


@router.post("/key/validate")
def validate_key_endpoint(body: ValidateKeyRequest):
    """Frontend calls this before showing Generate button."""
    valid, reason = validate_key(body.licence_key)
    if not valid:
        raise HTTPException(status_code=403, detail=reason)

    status = get_key_status(body.licence_key)
    return {
        "valid":     True,
        "remaining": status["remaining_generations"],
        "expires_at": status["expires_at"],
    }


@router.get("/key/status/{key}")
def key_status(key: str):
    """Returns remaining uses for display in frontend."""
    status = get_key_status(key)
    if not status:
        raise HTTPException(status_code=404, detail="Key not found")
    return status