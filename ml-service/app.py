from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.inference import router as inference_router

app = FastAPI(
    title="AI Mobile ML Service",
    description="Inference and preprocessing for the mobile AI stack",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(inference_router, prefix="/inference", tags=["inference"])


@app.get("/health")
def health():
    return {"status": "ok", "service": "ml-service"}
