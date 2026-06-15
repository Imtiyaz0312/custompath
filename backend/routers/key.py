"""
routers/key.py
==============
POST /api/key/consume — decrements 1 licence use.
Used by Result page when user triggers a third+ PDF download.

NOTE: /api/key/validate lives in payment.py (already existed there).
      This file only adds the consume endpoint.
"""
import logging
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.licence import consume_key

logger = logging.getLogger(__name__)
router = APIRouter()


class ConsumeRequest(BaseModel):
    licence_key: str


@router.post("/key/consume")
def key_consume(body: ConsumeRequest):
    """
    Consumes 1 licence use.
    Returns updated remaining count.
    Returns 403 if key is invalid or exhausted.
    """
    try:
        updated = consume_key(body.licence_key)
        return {
            "success":   True,
            "remaining": updated.get("remaining_generations", 0),
        }
    except ValueError as e:
        raise HTTPException(status_code=403, detail=str(e))
