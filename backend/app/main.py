from __future__ import annotations

import json
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from app.config import (
    APP_TITLE,
    APP_VERSION,
    ATHLETIC_INSIGHTS_FILENAME,
    CORS_ORIGINS,
    INSIGHTS_DIR,
    PLAYER_PRESETS_FILENAME,
    ROUTE_INSIGHTS_FILENAME,
)
from app.model_loader import model_bundle
from app.schemas import (
    AthleticProfileInsightsResponse,
    BatchPredictionRequest,
    BatchPredictionResponse,
    HealthResponse,
    PlayersResponse,
    PredictionResponse,
    RouteInsightsResponse,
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


def _load_insights_json(filename: str, insight_label: str) -> dict[str, Any]:
    path: Path = INSIGHTS_DIR / filename
    if not path.exists():
        raise HTTPException(
            status_code=503,
            detail=f"Precomputed {insight_label} data not available yet ({filename} not found).",
        )
    return json.loads(path.read_text(encoding="utf-8"))


@app.get(
    "/insights/athletic-profile",
    response_model=AthleticProfileInsightsResponse,
    tags=["Insights"],
)
def get_athletic_profile_insights() -> dict[str, Any]:
    return _load_insights_json(ATHLETIC_INSIGHTS_FILENAME, "athletic-profile insights")


@app.get(
    "/insights/routes",
    response_model=RouteInsightsResponse,
    tags=["Insights"],
)
def get_route_insights() -> dict[str, Any]:
    return _load_insights_json(ROUTE_INSIGHTS_FILENAME, "route-specific insights")


@app.get(
    "/players",
    response_model=PlayersResponse,
    tags=["Players"],
)
def get_players(
    search: str | None = Query(None, description="Optional case-insensitive substring filter on player name"),
) -> dict[str, Any]:
    data = _load_insights_json(PLAYER_PRESETS_FILENAME, "player presets")
    players = data["players"]
    if search:
        term = search.strip().lower()
        players = [p for p in players if term in p["display_name"].lower()]
    return {"count": len(players), "players": players}
