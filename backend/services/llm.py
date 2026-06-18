
# import json
# import os
# import re
# import logging
# from pathlib import Path

# from dotenv import load_dotenv
# from openai import AsyncOpenAI

# from prompts.strategy import get_system_prompt, build_user_prompt

# logger = logging.getLogger(__name__)

# # Load environment variables
# root_dir = Path(__file__).resolve().parent.parent
# load_dotenv(root_dir / ".env", override=True)

# _client: AsyncOpenAI | None = None


# def get_client() -> AsyncOpenAI:
#     global _client

#     if _client is None:
#         api_key = os.getenv("OPENAI_API_KEY")

#         if not api_key:
#             raise ValueError("OPENAI_API_KEY not found")

#         _client = AsyncOpenAI(api_key=api_key)

#     return _client


# EXPECTED_SECTIONS = [
#     "EXECUTIVE SUMMARY",
#     "RECOMMENDED BUSINESS",
#     "TARGET MARKET",
#     "REVENUE MODEL",
#     "90-DAY ACTION PLAN",
#     "MARKETING STRATEGY",
#     "FINANCIAL PLAN",
#     "RISK MITIGATION",
#     "SCALING ROADMAP",
#     "COMPETITIVE ADVANTAGE",
# ]

# DEFAULT_MODEL = "gpt-5.4-mini"


# async def generate_strategy(profile) -> dict:

#     model = os.getenv("OPENAI_MODEL", DEFAULT_MODEL)
#     client = get_client()

#     user_prompt = build_user_prompt(profile)

#     logger.info(f"Calling OpenAI with model: {model}")

#     try:

#         response = await client.chat.completions.create(
#             model=model,
#             messages=[
#                 {
#                     "role": "system",
#                     "content": SYSTEM_PROMPT,
#                 },
#                 {
#                     "role": "user",
#                     "content": user_prompt,
#                 },
#             ],
#             temperature=0.7,
#             max_completion_tokens=4000,
#             response_format={"type": "json_object"},
#         )

#         raw_text = response.choices[0].message.content.strip()

#         print("\n=== RAW LLM RESPONSE (first 1000 chars) ===")
#         print(raw_text[:1000])

#         # =========================================
#         # Parse JSON safely
#         # =========================================
#         try:
#             sections = json.loads(raw_text)

#         except json.JSONDecodeError:

#             logger.warning("Direct JSON parsing failed. Trying regex extraction.")

#             match = re.search(r"\{[\s\S]*\}", raw_text)

#             if match:
#                 try:
#                     sections = json.loads(match.group())

#                 except Exception:
#                     logger.exception("Regex JSON extraction failed")
#                     sections = {}

#             else:
#                 logger.error("No JSON object found in response")
#                 sections = {}

#         # =========================================
#         # Normalize section keys
#         # =========================================
#         sections = {
#             str(k).upper(): v
#             for k, v in sections.items()
#         }

#         # =========================================
#         # Normalize GPT outputs
#         # =========================================
#         for key, value in sections.items():

#             # Convert arrays -> bullet point string
#             if isinstance(value, list):

#                 cleaned_items = []

#                 for item in value:
#                     item = str(item).strip()

#                     if item:
#                         cleaned_items.append(f"- {item}")

#                 sections[key] = "\n".join(cleaned_items)

#             # Convert nested objects -> formatted string
#             elif isinstance(value, dict):

#                 sections[key] = json.dumps(
#                     value,
#                     indent=2,
#                     ensure_ascii=False
#                 )

#             # Convert numbers/bools/etc -> string
#             elif not isinstance(value, str):

#                 sections[key] = str(value)

#             # Clean extra spaces
#             else:

#                 sections[key] = value.strip()

#         # =========================================
#         # Ensure all required sections exist
#         # =========================================
#         for sec in EXPECTED_SECTIONS:

#             if (
#                 sec not in sections
#                 or not str(sections.get(sec, "")).strip()
#             ):

#                 sections[sec] = (
#                     "Section could not be generated. "
#                     "Please try again with more details."
#                 )

#         print("\n=== NORMALIZED SECTIONS ===")
#         for k in EXPECTED_SECTIONS:
#             print(f"{k}: {str(sections.get(k))[:120]}")

#         # =========================================
#         # Return CLEAN sections object
#         # =========================================
#         return sections

#     except Exception as e:

#         logger.error("LLM Error", exc_info=True)
#         print(f"\nERROR in generate_strategy: {e}")

#         fallback = {
#             sec: "Error generating section."
#             for sec in EXPECTED_SECTIONS
#         }

#         return fallback

# import json
# import os
# import re
# import logging
# from pathlib import Path

# from dotenv import load_dotenv
# from openai import AsyncOpenAI

# # Correct imports
# from prompts.strategy import get_system_prompt, build_user_prompt

# logger = logging.getLogger(__name__)

# # Load environment variables
# root_dir = Path(__file__).resolve().parent.parent
# load_dotenv(root_dir / ".env", override=True)

# _client: AsyncOpenAI | None = None


# def get_client() -> AsyncOpenAI:
#     global _client
#     if _client is None:
#         api_key = os.getenv("OPENAI_API_KEY")
#         if not api_key:
#             raise ValueError("OPENAI_API_KEY not found")
#         _client = AsyncOpenAI(api_key=api_key)
#     return _client


# EXPECTED_SECTIONS = [
#     "EXECUTIVE SUMMARY", "RECOMMENDED BUSINESS", "TARGET MARKET",
#     "REVENUE MODEL", "90-DAY ACTION PLAN", "MARKETING STRATEGY",
#     "FINANCIAL PLAN", "RISK MITIGATION", "SCALING ROADMAP",
#     "COMPETITIVE ADVANTAGE",
# ]

# DEFAULT_MODEL = "gpt-4o-mini"


# async def generate_strategy(profile) -> dict:
#     model = os.getenv("OPENAI_MODEL", DEFAULT_MODEL)
#     client = get_client()

#     language = getattr(profile, 'language', 'English')

#     # Use the correct system prompt based on language
#     system_prompt = get_system_prompt(language)
#     user_prompt = build_user_prompt(profile)

#     logger.info(f"Calling OpenAI | Model: {model} | Language: {language}")

#     try:
#         response = await client.chat.completions.create(
#             model=model,
#             messages=[
#                 {"role": "system", "content": system_prompt},   # ← Fixed
#                 {"role": "user", "content": user_prompt},
#             ],
#             temperature=0.7,
#             max_completion_tokens=4000,
#             response_format={"type": "json_object"},
#         )

#         raw_text = response.choices[0].message.content.strip()

#         print("\n=== RAW LLM RESPONSE (first 1000 chars) ===")
#         print(raw_text[:1000])

#         # Parse JSON safely
#         try:
#             sections = json.loads(raw_text)
#         except json.JSONDecodeError:
#             logger.warning("Direct JSON parsing failed. Trying regex.")
#             match = re.search(r"\{[\s\S]*\}", raw_text)
#             if match:
#                 sections = json.loads(match.group())
#             else:
#                 sections = {}

#         # Normalize keys to uppercase
#         sections = {str(k).upper(): v for k, v in sections.items()}

#         # Fill missing sections
#         for sec in EXPECTED_SECTIONS:
#             if sec not in sections or not str(sections.get(sec, "")).strip():
#                 sections[sec] = "Section could not be generated. Please try again with more details."

#         print("\n=== NORMALIZED SECTIONS ===")
#         for k in EXPECTED_SECTIONS:
#             print(f"{k}: {str(sections.get(k))[:150]}...")

#         return sections

#     except Exception as e:
#         logger.error("LLM Error", exc_info=True)
#         print(f"\nERROR in generate_strategy: {e}")

#         fallback = {sec: "Error generating section. Please try again." for sec in EXPECTED_SECTIONS}
#         return fallback

import json
import os
import re
import logging
from pathlib import Path

from dotenv import load_dotenv
from openai import AsyncOpenAI

from prompts.strategy import (
    get_system_prompt,
    build_user_prompt,
)

logger = logging.getLogger(__name__)

# =========================================================
# Load Environment Variables
# =========================================================

root_dir = Path(__file__).resolve().parent.parent
load_dotenv(root_dir / ".env", override=True)

# =========================================================
# OpenAI Client
# =========================================================

_client: AsyncOpenAI | None = None


def get_client() -> AsyncOpenAI:
    global _client

    if _client is None:

        api_key = os.getenv("OPENAI_API_KEY")

        if not api_key:
            raise ValueError("OPENAI_API_KEY not found")

        _client = AsyncOpenAI(api_key=api_key)

    return _client


# =========================================================
# Required JSON Sections
# =========================================================

EXPECTED_SECTIONS = [
    "EXECUTIVE SUMMARY",
    "RECOMMENDED BUSINESS",
    "TARGET MARKET",
    "REVENUE MODEL",
    "90-DAY ACTION PLAN",
    "MARKETING STRATEGY",
    "FINANCIAL PLAN",
    "RISK MITIGATION",
    "SCALING ROADMAP",
    "COMPETITIVE ADVANTAGE",
]

# =========================================================
# Default Model
# =========================================================

DEFAULT_MODEL = "gpt-5.4-mini"

# =========================================================
# Main Generator
# =========================================================


async def generate_strategy(profile) -> dict:

    model = os.getenv("OPENAI_MODEL", DEFAULT_MODEL)

    client = get_client()

    # =====================================================
    # Language
    # =====================================================

    language = getattr(profile, "language", "English")

    # =====================================================
    # Build Prompts
    # =====================================================

    system_prompt = get_system_prompt(language)

    user_prompt = build_user_prompt(profile)

    # =====================================================
    # STRICT LANGUAGE ENFORCEMENT
    # =====================================================

    if language == "Roman Hindi":

        user_prompt += """

==================================================
IMPORTANT LANGUAGE RULES
==================================================

- ALL JSON values MUST be written in natural Roman Hindi.
- Use Hindi-first sentence structure.
- Do NOT generate English paragraphs.
- Use conversational Hyderabadi Roman Hindi naturally.
- English words allowed ONLY for unavoidable technical/business terms.

For female users:
- use respectful wording like:
  - tum
  - tumhari
  - aap
  - aapki

For male users:
- slightly casual conversational tone allowed.

BAD:
"Your business should focus on scalable outreach."

GOOD:
"Tumhara business scalable outreach pe focus rehna mangta."

BAD:
"Your pricing strategy should target premium customers."

GOOD:
"Tumhari pricing strategy premium clients ko target karne wali rehni mangti."

Every section must remain in Roman Hindi.
"""

    else:

        user_prompt += """

==================================================
IMPORTANT LANGUAGE RULES
==================================================

- ALL JSON values MUST be written ONLY in professional English.
- Do NOT use Hindi words or slang.
- Maintain a premium, strategic, and practical tone.
"""

    logger.info(
        f"Calling OpenAI | Model: {model} | Language: {language}"
    )

    try:

        # =================================================
        # OpenAI Call
        # =================================================

        response = await client.chat.completions.create(
            model=model,
            messages=[
                {
                    "role": "system",
                    "content": system_prompt,
                },
                {
                    "role": "user",
                    "content": user_prompt,
                },
            ],
            temperature=0.7,
            max_completion_tokens=5000,
            response_format={"type": "json_object"},
        )

        raw_text = response.choices[0].message.content.strip()

        # print("\n================ RAW LLM RESPONSE ================\n")
        # print(raw_text[:4000])

        # =================================================
        # Parse JSON Safely
        # =================================================

        try:

            raw_sections = json.loads(raw_text)

        except json.JSONDecodeError:

            logger.warning(
                "Direct JSON parsing failed. Trying regex extraction."
            )

            match = re.search(
                r"\{[\s\S]*\}",
                raw_text,
                re.DOTALL,
            )

            if match:

                try:

                    raw_sections = json.loads(match.group())

                except Exception:

                    logger.exception(
                        "Regex extraction parsing failed"
                    )

                    raw_sections = {}

            else:

                logger.error(
                    "No JSON object found in response"
                )

                raw_sections = {}

        # =================================================
        # Normalize Keys
        # =================================================

        sections = {}

        key_map = {
            "EXECUTIVE": "EXECUTIVE SUMMARY",
            "RECOMMENDED": "RECOMMENDED BUSINESS",
            "TARGET": "TARGET MARKET",
            "REVENUE": "REVENUE MODEL",
            "90-DAY": "90-DAY ACTION PLAN",
            "ACTION PLAN": "90-DAY ACTION PLAN",
            "MARKETING": "MARKETING STRATEGY",
            "FINANCIAL": "FINANCIAL PLAN",
            "RISK": "RISK MITIGATION",
            "SCALING": "SCALING ROADMAP",
            "COMPETITIVE": "COMPETITIVE ADVANTAGE",
        }

        for original_key, value in raw_sections.items():

            clean_key = str(original_key).strip().upper()

            clean_key = re.sub(
                r"^\d+\.?\s*",
                "",
                clean_key,
            )

            matched = False

            for keyword, standard_key in key_map.items():

                if keyword in clean_key:

                    sections[standard_key] = value

                    matched = True

                    break

            if not matched:

                sections[clean_key] = value

        # =================================================
        # Normalize Values
        # =================================================

        for key, value in sections.items():

            # ------------------------------------------------
            # Convert list -> bullet string
            # ------------------------------------------------

            if isinstance(value, list):

                cleaned_items = []

                for item in value:

                    item = str(item).strip()

                    if item:

                        cleaned_items.append(f"* {item}")

                sections[key] = "\n".join(cleaned_items)

            # ------------------------------------------------
            # Convert dict -> formatted string
            # ------------------------------------------------

            elif isinstance(value, dict):

                sections[key] = json.dumps(
                    value,
                    indent=2,
                    ensure_ascii=False,
                )

            # ------------------------------------------------
            # Convert non-string -> string
            # ------------------------------------------------

            elif not isinstance(value, str):

                sections[key] = str(value)

            # ------------------------------------------------
            # Clean strings
            # ------------------------------------------------

            else:

                cleaned = value.strip()

                cleaned = cleaned.replace(
                    "```json",
                    "",
                )

                cleaned = cleaned.replace(
                    "```",
                    "",
                )

                sections[key] = cleaned.strip()

        # =================================================
        # Ensure All Sections Exist
        # =================================================

        for sec in EXPECTED_SECTIONS:

            if (
                sec not in sections
                or not str(sections.get(sec, "")).strip()
            ):

                if language == "Roman Hindi":

                    sections[sec] = (
                        "Ye section properly generate nahi ho paya. "
                        "Dobara try karo."
                    )

                else:

                    sections[sec] = (
                        "Section could not be generated. "
                        "Please try again with more details."
                    )

        # =================================================
        # Debug Output
        # =================================================

        # print(
        #     "\n================ FINAL NORMALIZED OUTPUT ================\n"
        # )

        # for k in EXPECTED_SECTIONS:

        #     preview = str(
        #         sections.get(k, "")
        #     )[:200]

        #     print(f"{k}: {preview}\n")

        # =================================================
        # Return Final Clean Output
        # =================================================

        return sections

    except Exception as e:

        logger.error(
            "LLM Error",
            exc_info=True,
        )

        print(f"\nERROR in generate_strategy: {e}")

        fallback = {}

        for sec in EXPECTED_SECTIONS:

            if language == "Roman Hindi":

                fallback[sec] = (
                    "Is section mein error aaya. "
                    "Please dobara try karo."
                )

            else:

                fallback[sec] = (
                    "Error generating section."
                )

        return fallback