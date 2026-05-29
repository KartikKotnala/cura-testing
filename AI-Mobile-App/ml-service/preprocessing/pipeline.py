def preprocess(prompt: str, context: dict | None = None) -> dict:
    """Normalize input for the inference engine."""
    text = prompt.strip().lower()
    return {
        "text": text,
        "length": len(text),
        "context": context or {},
    }
