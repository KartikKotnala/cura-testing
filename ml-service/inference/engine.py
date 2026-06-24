"""
CURA Vision — inference engine.

Loads the best saved EfficientNet-B0 model from models/best_model.pt and
runs classification on the preprocessed image tensor.

Falls back to a rule-based placeholder if no model file is found so the
service can start cleanly before training is complete.
"""

import logging
import os
from pathlib import Path
from typing import Optional

import numpy as np

logger = logging.getLogger(__name__)

MODEL_PATH = Path(__file__).parent.parent / "models" / "best_model.pt"

# ── Class definitions ─────────────────────────────────────────────────────────
# These match the training script label order.
# Extend / replace once you train on your chosen dataset.
CLASSES = {
    "chest":   ["Normal", "Pneumonia", "Pleural Effusion", "Cardiomegaly", "Atelectasis"],
    "skin":    ["Benign", "Malignant Melanoma", "Basal Cell Carcinoma", "Eczema", "Psoriasis"],
    "mri":     ["Normal", "Tumor", "Haemorrhage", "Ischaemic Stroke", "Lesion"],
    "eye":     ["Normal", "Diabetic Retinopathy", "Glaucoma", "Macular Degeneration", "Cataract"],
    "general": ["Normal", "Abnormal"],
}

STATUS_MAP = {
    # findings that should flag "critical"
    "critical": {
        "Malignant Melanoma", "Basal Cell Carcinoma", "Tumor",
        "Haemorrhage", "Ischaemic Stroke", "Pneumonia",
    },
    # findings that should trigger "review"
    "review": {
        "Pleural Effusion", "Cardiomegaly", "Atelectasis",
        "Diabetic Retinopathy", "Glaucoma", "Macular Degeneration",
        "Lesion", "Abnormal", "Eczema", "Psoriasis",
    },
}


# ── Model cache (loaded once on first call) ───────────────────────────────────
_model_cache: Optional[object] = None
_torch_available = False

try:
    import torch
    import torch.nn as nn
    _torch_available = True
except ImportError:
    logger.warning("PyTorch not installed — running in placeholder mode.")


def _load_model():
    """Load EfficientNet-B0 from disk (cached after first load)."""
    global _model_cache
    if _model_cache is not None:
        return _model_cache

    if not _torch_available:
        return None

    if not MODEL_PATH.exists():
        logger.info("No trained model found at %s — placeholder active.", MODEL_PATH)
        return None

    try:
        import torch
        from torchvision.models import efficientnet_b0

        num_classes = max(len(v) for v in CLASSES.values())
        model = efficientnet_b0(weights=None)
        model.classifier[1] = __import__("torch").nn.Linear(
            model.classifier[1].in_features, num_classes
        )
        checkpoint = torch.load(MODEL_PATH, map_location="cpu")
        # Support both raw state-dict and wrapped checkpoint
        state_dict = checkpoint.get("model_state_dict", checkpoint)
        model.load_state_dict(state_dict, strict=False)
        model.eval()
        _model_cache = model
        logger.info("Model loaded from %s", MODEL_PATH)
        return model
    except Exception as exc:
        logger.error("Model load failed: %s", exc)
        return None


def run_prediction(features: dict) -> dict:
    """
    Run inference on preprocessed features.

    Priority:
      1. Trained PyTorch model (best_model.pt)
      2. Gemini Vision API (if USE_GEMINI=true and GEMINI_API_KEY set)
      3. Placeholder

    features keys:
      - image_tensor  : np.ndarray (1,3,224,224) or None
      - scan_type     : str
      - has_image     : bool
      - prompt        : str
      - context       : dict (contains raw imageBase64 for Gemini)
    """
    scan_type = features.get("scan_type", "general")
    has_image = features.get("has_image", False)
    tensor    = features.get("image_tensor")
    image_b64 = (features.get("context") or {}).get("imageBase64", "")

    model = _load_model()

    if model is not None and has_image and tensor is not None and _torch_available:
        return _run_torch_inference(model, tensor, scan_type)
    else:
        return _gemini_or_placeholder(scan_type, has_image, image_b64)


def _run_torch_inference(model, tensor: np.ndarray, scan_type: str) -> dict:
    import torch
    import torch.nn.functional as F

    class_list = CLASSES.get(scan_type, CLASSES["general"])

    with torch.no_grad():
        t = torch.from_numpy(tensor)
        logits = model(t)                          # (1, num_classes)
        # Only consider classes for this scan type
        n = len(class_list)
        logits = logits[:, :n]
        probs  = F.softmax(logits, dim=1).squeeze(0).numpy()

    top_idx   = int(np.argmax(probs))
    top_label = class_list[top_idx]
    top_conf  = float(probs[top_idx])

    status = _label_to_status(top_label)

    return {
        "result":        top_label,
        "confidence":    round(top_conf, 4),
        "status":        status,
        "model_version": "cura-vision-efficientnet-b0-v1",
        "all_probs":     {class_list[i]: round(float(probs[i]), 4) for i in range(n)},
    }


def _gemini_or_placeholder(scan_type: str, has_image: bool, image_b64: str) -> dict:
    """Try Gemini Vision first; fall back to placeholder if unavailable."""
    if has_image and image_b64 and os.getenv("USE_GEMINI", "false").lower() == "true":
        try:
            from inference.gemini_fallback import run_gemini_inference
            result = run_gemini_inference(image_b64, scan_type)
            if result:
                logger.info("Gemini fallback succeeded for scan_type=%s", scan_type)
                return result
        except Exception as exc:
            logger.warning("Gemini fallback error: %s", exc)

    reason = "no image provided" if not has_image else "model not yet trained"
    return {
        "result":        f"[Placeholder — {reason}] Scan type: {scan_type}",
        "confidence":    None,
        "status":        "normal",
        "model_version": "placeholder-v0",
    }


# keep old name for compat
def _placeholder(scan_type: str, has_image: bool) -> dict:
    return _gemini_or_placeholder(scan_type, has_image, "")


def _label_to_status(label: str) -> str:
    if label in STATUS_MAP["critical"]:
        return "critical"
    if label in STATUS_MAP["review"]:
        return "review"
    return "normal"
