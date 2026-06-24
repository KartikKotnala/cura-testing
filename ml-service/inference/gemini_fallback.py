"""
CURA Gemini Vision fallback.

When USE_GEMINI=true in .env and no trained model exists,
this module calls the Gemini API with the base64 image and
a structured medical prompt, then parses the JSON response
into the same shape as the ML engine.

Set GEMINI_API_KEY in ml-service/.env to enable.
"""

import json
import logging
import os
import re

logger = logging.getLogger(__name__)

_SDK_AVAILABLE = False
try:
    import google.generativeai as genai
    _SDK_AVAILABLE = True
except ImportError:
    logger.warning("google-generativeai not installed. pip install google-generativeai")


MEDICAL_PROMPT_TEMPLATE = """
You are a medical AI assistant. Analyse the attached {scan_type} image.

Respond ONLY with a JSON object in this exact format:
{{
  "finding": "<primary finding in 3-6 words>",
  "status": "<one of: normal | review | critical>",
  "confidence": <float 0.0-1.0>,
  "summary": "<1-2 sentence plain-language explanation>",
  "recommendations": ["<recommendation 1>", "<recommendation 2>"]
}}

Use "normal" status for healthy scans, "review" for anomalies needing follow-up,
"critical" for urgent findings requiring immediate attention.
"""


def run_gemini_inference(image_b64: str, scan_type: str) -> dict | None:
    """
    Returns a dict matching run_prediction() output, or None on failure.
    """
    if not _SDK_AVAILABLE:
        return None

    api_key = os.getenv("GEMINI_API_KEY", "")
    if not api_key:
        logger.warning("GEMINI_API_KEY not set — skipping Gemini fallback")
        return None

    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = MEDICAL_PROMPT_TEMPLATE.format(scan_type=scan_type)
        image_part = {
            "mime_type": "image/jpeg",
            "data":       image_b64,
        }

        response = model.generate_content([prompt, image_part])
        text     = response.text.strip()

        # Strip markdown code fences if present
        text = re.sub(r"^```(?:json)?|```$", "", text, flags=re.MULTILINE).strip()
        parsed = json.loads(text)

        return {
            "result":        parsed.get("finding", "Analysis complete"),
            "confidence":    float(parsed.get("confidence", 0.85)),
            "status":        parsed.get("status", "normal"),
            "model_version": "gemini-1.5-flash-vision",
            "summary":       parsed.get("summary", ""),
            "recommendations": parsed.get("recommendations", []),
        }

    except Exception as exc:
        logger.error("Gemini inference failed: %s", exc)
        return None
