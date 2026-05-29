from fastapi import APIRouter
from pydantic import BaseModel

from inference.engine import run_prediction
from preprocessing.pipeline import preprocess

router = APIRouter()


class PredictRequest(BaseModel):
    prompt: str
    context: dict | None = None


class PredictResponse(BaseModel):
    result: str
    confidence: float | None = None
    model_version: str = "stub-v1"


@router.post("/predict", response_model=PredictResponse)
def predict(body: PredictRequest):
    features = preprocess(body.prompt, body.context)
    output = run_prediction(features)
    return PredictResponse(**output)
