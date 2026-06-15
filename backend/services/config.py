# services/config.py
import os
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY     = os.getenv("OPENAI_API_KEY", "")
SHEETS_WEBHOOK_URL = os.getenv("SHEETS_WEBHOOK_URL", "")

if not OPENAI_API_KEY:
    raise ValueError("❌ OPENAI_API_KEY environment variable is not set!")
