def run_prediction(features: dict) -> dict:
    """
    Stub inference — swap with real model load from models/.
    """
    text = features.get("text", "")
    return {
        "result": f"[AI] Processed: {text[:120]}{'...' if len(text) > 120 else ''}",
        "confidence": 0.92,
        "model_version": "stub-v1",
    }
