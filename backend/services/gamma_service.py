

# import os
# import asyncio
# import httpx
# import random
# from dotenv import load_dotenv

# load_dotenv()

# GAMMA_API_KEY = os.getenv("GAMMA_API_KEY")
# GAMMA_BASE = "https://public-api.gamma.app/v1.0"

# # ✅ Your Gamma Template IDs
# GAMMA_TEMPLATES = [
#     "g_xt6xd8nm3awwru2",
#     "g_c03gpe00os8pzqn",
#     "g_88lkkq5arhx1vms",
#     "g_022mhv7yriv7zo5",
#     "g_ekjwpdubl7974r5",
#     "g_83chhoswop88g6x",
#     "g_s5m3xu8emw7ejf5",
# ]

# # ✅ Prevent same template twice
# last_template = None

# def get_next_template():
#     global last_template

#     if not GAMMA_TEMPLATES:
#         raise ValueError("No Gamma Template IDs configured")

#     # Avoid repeating same template
#     choices = [t for t in GAMMA_TEMPLATES if t != last_template]

#     # Fallback if only one template exists
#     if not choices:
#         choices = GAMMA_TEMPLATES

#     selected = random.choice(choices)
#     last_template = selected

#     return selected


# async def generate_pdf_via_gamma(sections: dict, profile=None) -> bytes:
#     if not GAMMA_API_KEY:
#         raise ValueError("GAMMA_API_KEY not found in .env")

#     if not GAMMA_TEMPLATES:
#         raise ValueError("No Gamma Template IDs configured")

#     # 🎨 Select template
#     template_id = get_next_template()
#     print(f"🎨 Using Gamma Template: {template_id}")

#     # Convert LLM sections → prompt text
#     prompt_text = "\n\n".join([f"{k}:\n{v}" for k, v in sections.items()])

#     payload = {
#         "gammaId": template_id,
#         "prompt": prompt_text,
#         "exportAs": "pdf"
#     }

#     headers = {
#         "X-API-KEY": GAMMA_API_KEY,
#         "Content-Type": "application/json"
#     }

#     async with httpx.AsyncClient(timeout=360.0) as client:
#         print("🚀 Sending request to Gamma...")
#         resp = await client.post(
#             f"{GAMMA_BASE}/generations/from-template",
#             json=payload,
#             headers=headers
#         )

#         # ✅ Accept 201 (important)
#         if resp.status_code not in [200, 201]:
#             raise Exception(f"Gamma Start Error {resp.status_code}: {resp.text}")

#         gen_id = resp.json().get("generationId")
#         print(f"✅ Generation started | ID: {gen_id}")

#         # 🔁 Poll for completion
#         for i in range(120):
#             await asyncio.sleep(3)
#             print(f"⏳ Polling attempt {i+1}/120...")

#             status_resp = await client.get(
#                 f"{GAMMA_BASE}/generations/{gen_id}",
#                 headers=headers
#             )

#             if status_resp.status_code == 200:
#                 status = status_resp.json()

#                 if status.get("status") == "completed":
#                     pdf_url = (
#                         status.get("pdfUrl")
#                         or status.get("exportUrl")
#                         or status.get("downloadUrl")
#                     )

#                     if pdf_url:
#                         print("⬇️ Downloading PDF...")
#                         pdf_resp = await client.get(pdf_url)

#                         if pdf_resp.status_code == 200:
#                             print("🎉 Gamma PDF Generated Successfully!")
#                             return pdf_resp.content

#         raise Exception("Gamma took too long to generate the PDF.")


# # ✅ FastAPI wrapper
# async def generate_pdf(profile, sections: dict) -> bytes:
#     return await generate_pdf_via_gamma(sections, profile)

import os
import asyncio
import httpx
import random
from dotenv import load_dotenv

load_dotenv()

GAMMA_API_KEY = os.getenv("GAMMA_API_KEY")
GAMMA_BASE = "https://public-api.gamma.app/v1.0"

# Your Gamma Template IDs (cycling)
GAMMA_TEMPLATES = [
    "g_xt6xd8nm3awwru2",
    "g_c03gpe00os8pzqn",
    "g_88lkkq5arhx1vms",
    "g_022mhv7yriv7zo5",
    "g_ekjwpdubl7974r5",
    "g_83chhoswop88g6x",
    "g_s5m3xu8emw7ejf5",
]

last_template = None

def get_next_template():
    global last_template
    if not GAMMA_TEMPLATES:
        raise ValueError("No Gamma Template IDs configured")

    choices = [t for t in GAMMA_TEMPLATES if t != last_template] or GAMMA_TEMPLATES
    selected = random.choice(choices)
    last_template = selected
    return selected


async def generate_pdf_via_gamma(sections: dict, profile=None) -> bytes:
    if not GAMMA_API_KEY:
        raise ValueError("GAMMA_API_KEY not found in .env")

    p = profile.dict() if hasattr(profile, 'dict') else (profile.model_dump() if hasattr(profile, 'model_dump') else profile or {})

    title = f"{p.get('name', 'Entrepreneur')}'s Business Strategy"

    # Strong expansion instructions for Gamma
    expansion_instruction = """
Create a LONG, DETAILED, and PROFESSIONAL presentation.
- Use 12 to 15 slides minimum.
- Expand every section with clear explanations, bullet points, steps, and practical advice.
- Do not summarize. Make content rich, actionable, and easy to understand.
- Use good headings, bullet points, and spacing for readability.
- Make the document comprehensive and valuable.
"""

    # Build rich content
    content = f"""
# {title}

{expansion_instruction}

**For:** {p.get('name')} | {p.get('occupation')} | {p.get('location', 'India')}
"""

    for sec in [
        "EXECUTIVE SUMMARY", "RECOMMENDED BUSINESS", "TARGET MARKET",
        "REVENUE MODEL", "90-DAY ACTION PLAN", "MARKETING STRATEGY",
        "FINANCIAL PLAN", "RISK MITIGATION", "SCALING ROADMAP",
        "COMPETITIVE ADVANTAGE"
    ]:
        if text := sections.get(sec):
            content += f"\n## {sec}\n{text}\n\n"

    payload = {
        "gammaId": get_next_template(),
        "prompt": content.strip(),
        "exportAs": "pdf"
    }

    headers = {
        "X-API-KEY": GAMMA_API_KEY,
        "Content-Type": "application/json"
    }

    async with httpx.AsyncClient(timeout=480.0) as client:   # 8 minutes timeout
        print("🚀 Sending detailed request to Gamma...")
        resp = await client.post(
            f"{GAMMA_BASE}/generations/from-template",
            json=payload,
            headers=headers
        )

        if resp.status_code not in [200, 201]:
            raise Exception(f"Gamma Start Error {resp.status_code}: {resp.text}")

        gen_id = resp.json().get("generationId")
        print(f"✅ Generation started | ID: {gen_id} | Expecting 12-15 pages")

        # Longer polling
        for i in range(160):   # ~8 minutes
            await asyncio.sleep(3)
            print(f"⏳ Polling attempt {i+1}/160...")

            status_resp = await client.get(f"{GAMMA_BASE}/generations/{gen_id}", headers=headers)

            if status_resp.status_code == 200:
                status = status_resp.json()
                if status.get("status") == "completed":
                    pdf_url = status.get("pdfUrl") or status.get("exportUrl") or status.get("downloadUrl")
                    if pdf_url:
                        print("⬇️ Downloading PDF...")
                        pdf_resp = await client.get(pdf_url)
                        if pdf_resp.status_code == 200:
                            print("🎉 Gamma PDF Generated Successfully! (Long Detailed Version)")
                            return pdf_resp.content

        raise Exception("Gamma took too long to generate the detailed PDF. Please try again.")