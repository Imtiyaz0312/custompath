#!/usr/bin/env python3
"""
run.py — starts the CustomPath FastAPI backend.
Usage:  python run.py
Or:     uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""
import os
from dotenv import load_dotenv

load_dotenv()   # reads .env into os.environ

import uvicorn

if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))

    print(f"""
╔══════════════════════════════════════════╗
║        CUSTOMPATH AI — Backend           ║
╠══════════════════════════════════════════╣
║  http://{host}:{port}
║  API docs: http://localhost:{port}/docs
╚══════════════════════════════════════════╝
    """)

    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=False,          # set reload=False in production
        log_level="info",
    )
