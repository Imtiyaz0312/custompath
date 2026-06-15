"""
CustomPath AI — FastAPI Backend
"""
from dotenv import load_dotenv
load_dotenv()

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from routers import generate, pdf_gen, payment, feedback
from routers import key as key_router

app = FastAPI(title="CustomPath AI API", version="3.0.0")

# ── CORS ──────────────────────────────────────────────────────────────────────
raw     = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
origins = [o.strip() for o in raw.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(generate.router,   prefix="/api")
app.include_router(pdf_gen.router,    prefix="/api")
app.include_router(payment.router,    prefix="/api")   # includes /api/key/validate
app.include_router(feedback.router,   prefix="/api")   # includes /api/feedback + /api/leads/track
app.include_router(key_router.router, prefix="/api")   # includes /api/key/consume


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "custompath-backend", "version": "3.0.0"}


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    return JSONResponse(status_code=500, content={"detail": str(exc)})
