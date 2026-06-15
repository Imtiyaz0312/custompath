

# """
# POST /api/generate-pdf
# =======================
# Uses Gamma.app with Template IDs from gamma_service.py
# """

# import logging
# from fastapi import APIRouter, HTTPException
# from fastapi.responses import StreamingResponse
# import io

# from schemas import PDFRequest
# # from services.gamma_service import generate_pdf   # Correct import
# from services.gamma_service import generate_pdf_via_gamma
# logger = logging.getLogger(__name__)
# router = APIRouter()


# @router.post("/generate-pdf")
# async def generate_pdf_endpoint(request: PDFRequest):
#     try:
#         if not request.sections:
#             raise HTTPException(
#                 status_code=400,
#                 detail="Missing 'sections'. Please send the output from /api/generate endpoint."
#             )

#         sections = request.sections

#         logger.info("🎨 Starting Gamma PDF generation with template for %s", 
#                    getattr(request.profile, 'name', 'User'))

#         # IMPORTANT: Await the async function
#         pdf_bytes = await generate_pdf(request.profile, sections)

#         # Smart filename
#         name = getattr(request.profile, 'name', 'Strategy')
#         filename = f"{name.replace(' ', '_')}_CustomPath_Strategy.pdf"

#         logger.info("✅ Gamma PDF generated successfully")

#         return StreamingResponse(
#             io.BytesIO(pdf_bytes),
#             media_type="application/pdf",
#             headers={
#                 "Content-Disposition": f'attachment; filename="{filename}"',
#             },
#         )

#     except Exception as e:
#         logger.exception("PDF generation failed")
        
#         error_msg = str(e)
#         if "took too long" in error_msg.lower():
#             detail = "Gamma AI is taking longer than expected (it can take 2-5 minutes). Please try again."
#         elif "GAMMA_API_KEY" in error_msg:
#             detail = "Gamma API key is not configured properly. Check your .env file."
#         else:
#             detail = f"Failed to generate PDF with Gamma: {error_msg}"

#         raise HTTPException(
#             status_code=500,
#             detail=detail
#         )

"""
POST /api/generate-pdf
Uses Gamma.app to generate beautiful PDF from LLM output
"""

import logging
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
import io

from schemas import PDFRequest
from services.gamma_service import generate_pdf_via_gamma   # ← Correct import

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/generate-pdf")
async def generate_pdf_endpoint(request: PDFRequest):
    try:
        if not request.sections:
            raise HTTPException(
                status_code=400, 
                detail="Missing 'sections'. Send the output from /api/generate"
            )

        sections = request.sections

        logger.info(f"🎨 Starting Gamma PDF generation for {getattr(request.profile, 'name', 'User')}")

        # Call the correct async function
        pdf_bytes = await generate_pdf_via_gamma(sections, request.profile)

        # Smart filename
        name = getattr(request.profile, 'name', 'Strategy')
        filename = f"{name.replace(' ', '_')}_Stratforge_Strategy.pdf"

        logger.info("✅ Gamma PDF generated successfully")

        return StreamingResponse(
            io.BytesIO(pdf_bytes),
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
            },
        )

    except Exception as e:
        logger.exception("PDF generation failed")
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to generate PDF with Gamma: {str(e)}"
        )