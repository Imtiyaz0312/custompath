"""
POST /api/generate
==================
Validates licence key → generates strategy via LLM → consumes one use.
"""

import logging
from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel

from schemas import UserProfile, StrategyResponse
from services.llm import generate_strategy
from services.licence import validate_key, consume_key

logger = logging.getLogger(__name__)
router = APIRouter()


class GenerateWithKeyRequest(BaseModel):
    profile:     UserProfile
    licence_key: str


@router.post("/generate", response_model=StrategyResponse)
async def generate_endpoint(body: GenerateWithKeyRequest):
    """
    1. Validate licence key (fail fast before calling LLM)
    2. Generate strategy via LLM
    3. Consume one key use (only after successful generation)
    4. Return sections + remaining count
    """

    # ── Step 1: Validate key before calling LLM ──────────────────────
    valid, reason = validate_key(body.licence_key)
    if not valid:
        raise HTTPException(status_code=403, detail=reason)

    # ── Step 2: Generate strategy ─────────────────────────────────────
    try:
        sections = await generate_strategy(body.profile)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        logger.exception("Unexpected error in /api/generate")
        raise HTTPException(status_code=500, detail=f"Strategy generation failed: {e}")

    # ── Step 3: Consume key use after success ─────────────────────────
    remaining = 0
    try:
        updated   = consume_key(body.licence_key)
        remaining = updated.get("remaining_generations", 0)
    except ValueError as e:
        logger.warning("Key consume failed after successful generation: %s", e)

    # ── Step 4: Return ─────────────────────────────────────────────────
    return StrategyResponse(
        sections=sections,
        remaining_generations=remaining,
    )
