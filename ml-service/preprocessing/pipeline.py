"""
Real image preprocessing pipeline for CURA medical scan analysis.

Decodes base64 image from mobile app, resizes, normalises, and returns
a float32 tensor ready for EfficientNet-B0 inference.
"""

import base64
import io
import logging
from typing import Optional

import numpy as np
from PIL import Image

logger = logging.getLogger(__name__)

# ── ImageNet normalisation constants (used by EfficientNet) ──────────────────
_MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
_STD  = np.array([0.229, 0.224, 0.225], dtype=np.float32)
_IMG_SIZE = 224  # EfficientNet-B0 expects 224×224


def preprocess(prompt: str, context: Optional[dict] = None) -> dict:
    """
    Entry point called by the inference route.

    Returns a feature dict containing:
      - image_tensor  : np.ndarray shape (1, 3, 224, 224) or None
      - scan_type     : str
      - prompt        : str (cleaned)
      - has_image     : bool
    """
    context = context or {}
    image_b64: str = context.get("imageBase64", "") or context.get("image_base64", "")
    scan_type: str = context.get("scanType",    "general")
    prompt         = prompt.strip()

    image_tensor = None
    if image_b64:
        try:
            image_tensor = _decode_and_preprocess(image_b64)
            logger.info("Image decoded successfully, scan_type=%s", scan_type)
        except Exception as exc:
            logger.warning("Image decode failed: %s — running text-only path", exc)

    return {
        "image_tensor": image_tensor,
        "scan_type":    scan_type,
        "prompt":       prompt,
        "has_image":    image_tensor is not None,
    }


def _decode_and_preprocess(b64_string: str) -> np.ndarray:
    """Decode base64 → PIL → normalised numpy tensor (1,3,H,W)."""
    # Strip data-URI prefix if present ("data:image/jpeg;base64,...")
    if "," in b64_string:
        b64_string = b64_string.split(",", 1)[1]

    img_bytes = base64.b64decode(b64_string)
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    img = img.resize((_IMG_SIZE, _IMG_SIZE), Image.LANCZOS)

    arr = np.array(img, dtype=np.float32) / 255.0          # (H,W,3) in [0,1]
    arr = (arr - _MEAN) / _STD                              # normalise
    arr = arr.transpose(2, 0, 1)                            # (3,H,W)
    arr = arr[np.newaxis, ...]                              # (1,3,H,W)
    return arr
