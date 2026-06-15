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

logger = logging.getLogger(__name__)
router = APIRouter()

RAZORPAY_KEY_ID        = os.getenv("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET    = os.getenv("RAZORPAY_KEY_SECRET", "")
BASE_PRICE_PAISE       = int(os.getenv("BASE_PRICE_PAISE", "99900"))   # ₹999
COUPON_PRICE_PAISE     = int(os.getenv("COUPON_PRICE_PAISE", "29900"))  # ₹299
# COUPON_PRICE_PAISE     = int(os.getenv("COUPON_PRICE_PAISE", "100"))  # ₹1
COUPON_CODE            = "NAVEED70"
COUPON_MAX_USES        = 500

from services.db import get_coupons_collection

def _get_coupon_uses() -> int:
    doc = get_coupons_collection().find_one({"code": COUPON_CODE})
    return doc.get("uses", 0) if doc else 0

def _increment_coupon():
    get_coupons_collection().update_one(
        {"code": COUPON_CODE},
        {"$inc": {"uses": 1}},
        upsert=True,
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
    if body.coupon.upper() != COUPON_CODE:
        raise HTTPException(status_code=400, detail="Invalid coupon code.")
    uses = _get_coupon_uses()
    if uses >= COUPON_MAX_USES:
        raise HTTPException(status_code=400, detail="Coupon limit reached.")
    return {"valid": True, "discounted_price": COUPON_PRICE_PAISE, "remaining": COUPON_MAX_USES - uses}

@router.post("/payment/create-order")
def create_order(body: CreateOrderRequest):
    try:
        coupon_applied = False
        price = BASE_PRICE_PAISE
        if body.coupon.upper() == COUPON_CODE:
            uses = _get_coupon_uses()
            if uses < COUPON_MAX_USES:
                price = COUPON_PRICE_PAISE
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

        # Generate licence key
        # Increment coupon if used
        if body.coupon.upper() == COUPON_CODE:
            _increment_coupon()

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
