from __future__ import annotations

import os
from pathlib import Path


BACKEND_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = BACKEND_DIR.parent
DEFAULT_MODELS_DIR = REPO_ROOT / "ML TEAM" / "Models"

MODELS_DIR = Path(os.getenv("MODELS_DIR", str(DEFAULT_MODELS_DIR)))
MODEL_FILENAME = os.getenv("MODEL_FILENAME", "winning_model_pipeline.joblib")
METADATA_FILENAME = os.getenv("METADATA_FILENAME", "model_metadata.json")

APP_TITLE = "WR Separation Prediction API"
APP_VERSION = "1.0.0"

# Comma-separated origins in CORS_ORIGINS env var, defaulting to "*" for local dev
_raw_origins = os.getenv("CORS_ORIGINS", "*")
CORS_ORIGINS: list[str] = (
    ["*"] if _raw_origins.strip() == "*" else [o.strip() for o in _raw_origins.split(",") if o.strip()]
)
