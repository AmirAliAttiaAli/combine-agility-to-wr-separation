from __future__ import annotations

from contextlib import asynccontextmanager
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import APP_TITLE, APP_VERSION, CORS_ORIGINS
from app.model_loader import model_bundle
from app.schemas import (
    BatchPredictionRequest,
    BatchPredictionResponse,
    HealthResponse,
    PredictionResponse,
    SeparationFeatures,
)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    model_bundle.load()
    yield


app = FastAPI(
    title=APP_TITLE,
    version=APP_VERSION,
    description="Route-conditional WR separation prediction API backed by XGBoost (log1p Duan).",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse, tags=["System"])
def health() -> HealthResponse:
    return HealthResponse(
        status="ok" if model_bundle.is_loaded else "degraded",
        model_loaded=model_bundle.is_loaded,
        model_name=model_bundle.metadata.get("winning_model"),
    )


@app.get("/metadata", tags=["Model"])
def get_metadata() -> dict[str, Any]:
    if not model_bundle.is_loaded:
        raise HTTPException(status_code=503, detail="Model not loaded")
    return {
        **model_bundle.metadata,
        "route_categories": model_bundle.route_categories,
    }


@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict(features: SeparationFeatures) -> PredictionResponse:
    if not model_bundle.is_loaded:
        raise HTTPException(status_code=503, detail="Model not loaded")
    pred = model_bundle.predict([features.model_dump()])[0]
    return PredictionResponse(
        predicted_separation_yards=pred,
        model_name=model_bundle.metadata.get("winning_model", "unknown"),
        winning_track=model_bundle.metadata.get("winning_track", "unknown"),
    )


@app.post("/predict/batch", response_model=BatchPredictionResponse, tags=["Prediction"])
def predict_batch(payload: BatchPredictionRequest) -> BatchPredictionResponse:
    if not model_bundle.is_loaded:
        raise HTTPException(status_code=503, detail="Model not loaded")
    records = [item.model_dump() for item in payload.items]
    preds = model_bundle.predict(records)
    return BatchPredictionResponse(
        predictions=preds,
        count=len(preds),
        model_name=model_bundle.metadata.get("winning_model", "unknown"),
        winning_track=model_bundle.metadata.get("winning_track", "unknown"),
    )
