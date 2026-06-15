
"""
Gamma.app PDF Generation with Template Selection Logic
"""

import os
import asyncio
import httpx
import random
from dotenv import load_dotenv

load_dotenv()

GAMMA_API_KEY = os.getenv("GAMMA_API_KEY")
GAMMA_BASE = "https://public-api.gamma.app/v1.0"

SECTION_ORDER = [
    "EXECUTIVE SUMMARY", "RECOMMENDED BUSINESS", "TARGET MARKET",
    "REVENUE MODEL", "90-DAY ACTION PLAN", "MARKETING STRATEGY",
    "FINANCIAL PLAN", "RISK MITIGATION", "SCALING ROADMAP",
    "COMPETITIVE ADVANTAGE",
]

# Strong visual style prompts
STYLE_PROMPTS = [
    "Create a modern dark theme with deep purple, gold accents, and elegant layout",
    "Use a bold startup style with black background and bright orange accents",
    "Design with a clean professional look using navy blue and silver",
    "Use a vibrant creative style with teal and white, dynamic layouts",
    "Make it premium and elegant with deep burgundy and gold",
    "Create a tech-forward style with blue gradients and modern cards",
    "Use a warm approachable style with earth tones and friendly design",
]

async def generate_pdf_via_gamma(sections: dict, profile=None) -> bytes:
    if not GAMMA_API_KEY:
        raise ValueError("GAMMA_API_KEY not found in .env")

    p = profile.dict() if hasattr(profile, 'dict') else (profile.model_dump() if hasattr(profile, 'model_dump') else profile or {})

    title = f"{p.get('name', 'Entrepreneur')}'s Business Strategy"

    style_instruction = random.choice(STYLE_PROMPTS)
    print(f"🎨 Applying style: {style_instruction}")

    content = f"""
# {title}

{style_instruction}

**For:** {p.get('name')} | {p.get('occupation')} | {p.get('location', 'India')}

"""

    for sec in SECTION_ORDER:
        if text := sections.get(sec):
            content += f"## {sec}\n{text}\n\n"

    payload = {
        "inputText": content.strip(),
        "textMode": "preserve",
        "format": "presentation",
        "numCards": 12,
        "exportAs": "pdf"
    }

    headers = {
        "X-API-KEY": GAMMA_API_KEY,
        "Content-Type": "application/json"
    }

    async with httpx.AsyncClient(timeout=360.0) as client:
        print("🚀 Sending request to Gamma...")
        resp = await client.post(f"{GAMMA_BASE}/generations", json=payload, headers=headers)

        if resp.status_code != 201:
            raise Exception(f"Gamma Start Error {resp.status_code}: {resp.text}")

        gen_id = resp.json().get("generationId")
        print(f"✅ Generation started | ID: {gen_id}")

        for i in range(100):
            await asyncio.sleep(3)
            print(f"⏳ Polling attempt {i+1}/100...")

            status_resp = await client.get(f"{GAMMA_BASE}/generations/{gen_id}", headers=headers)

            if status_resp.status_code == 200:
                status = status_resp.json()
                if status.get("status") == "completed":
                    pdf_url = status.get("pdfUrl") or status.get("exportUrl") or status.get("downloadUrl")
                    if pdf_url:
                        print("⬇️ Downloading PDF...")
                        pdf_resp = await client.get(pdf_url)
                        if pdf_resp.status_code == 200:
                            print("🎉 Gamma PDF Generated Successfully!")
                            return pdf_resp.content

        raise Exception("Gamma took too long to generate the PDF. Please try again later.")


def generate_pdf(profile, sections: dict):
    return asyncio.run(generate_pdf_via_gamma(sections, profile))