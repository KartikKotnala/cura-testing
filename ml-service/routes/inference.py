from fastapi import APIRouter
from pydantic import BaseModel
from typing import Any

from inference.engine import run_prediction
from preprocessing.pipeline import preprocess

router = APIRouter()


class PredictRequest(BaseModel):
    prompt: str
    context: dict[str, Any] | None = None


class PredictResponse(BaseModel):
    result: str
    confidence: float | None = None
    status: str = "normal"
    model_version: str = "stub-v1"
    summary: str | None = None
    recommendations: list[str] | None = None


@router.post("/predict", response_model=PredictResponse)
def predict(body: PredictRequest):
    # Preprocess returns features dict including image_tensor and metadata
    features = preprocess(body.prompt, body.context)
    # Pass raw context through so engine can hand off imageBase64 to Gemini
    features["context"] = body.context or {}
    output = run_prediction(features)
    return PredictResponse(
        result=output.get("result", ""),
        confidence=output.get("confidence"),
        status=output.get("status", "normal"),
        model_version=output.get("model_version", "unknown"),
        summary=output.get("summary"),
        recommendations=output.get("recommendations"),
    )
