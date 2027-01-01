from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import pandas as pd

from app.config import METADATA_FILENAME, MODEL_FILENAME, MODELS_DIR


MISSING_FLAG_PAIRS: tuple[tuple[str, str], ...] = (
    ("forty", "forty_missing"),
    ("vertical", "vertical_missing"),
    ("broad_jump", "broad_jump_missing"),
    ("three_cone", "three_cone_missing"),
    ("short_shuttle", "short_shuttle_missing"),
    ("bench_reps", "bench_reps_missing"),
    ("cushion", "cushion_missing"),
)


class ModelBundle:
    """Holds the loaded DuanLog1pRegressor pipeline and its metadata."""

    def __init__(self, models_dir: Path = MODELS_DIR) -> None:
        self.models_dir = models_dir
        self.model: Any = None
        self.metadata: dict[str, Any] = {}
        self.input_cols: list[str] = []
        self.route_categories: list[str] = []

    def load(self) -> None:
        """Load duan_regressor, joblib pipeline, and model_metadata.json."""
        models_dir_str = str(self.models_dir)
        if models_dir_str not in sys.path:
            sys.path.insert(0, models_dir_str)

        # Ensure duan_regressor is importable before unpickling
        import duan_regressor  # noqa: F401

        model_path = self.models_dir / MODEL_FILENAME
        metadata_path = self.models_dir / METADATA_FILENAME

        if not model_path.exists():
            raise FileNotFoundError(f"Model file not found: {model_path}")
        if not metadata_path.exists():
            raise FileNotFoundError(f"Metadata file not found: {metadata_path}")

        self.model = joblib.load(model_path)
        self.metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        self.input_cols = list(self.metadata["input_cols"])

        # Extract locked route_ran categories from CategoryCaster step if present
        est = getattr(self.model, "estimator_", self.model)
        if hasattr(est, "named_steps") and "pre" in est.named_steps:
            cats = getattr(est.named_steps["pre"], "categories_", {})
            self.route_categories = list(cats.get("route_ran", []))

    @property
    def is_loaded(self) -> bool:
        return self.model is not None

    def prepare_dataframe(self, records: list[dict[str, Any]]) -> pd.DataFrame:
        """Convert validated input dicts into a DataFrame matching training columns."""
        rows: list[dict[str, Any]] = []
        for rec in records:
            row = dict(rec)
            # Auto-populate *_missing flags when omitted
            for feat_col, flag_col in MISSING_FLAG_PAIRS:
                if row.get(flag_col) is None:
                    row[flag_col] = 1 if row.get(feat_col) is None else 0

            if row.get("route_ran") is not None:
                row["route_ran"] = str(row["route_ran"]).strip().upper()

            rows.append({col: row.get(col, np.nan) for col in self.input_cols})

        df = pd.DataFrame(rows, columns=self.input_cols)
        for col in self.input_cols:
            if col != "route_ran":
                df[col] = pd.to_numeric(df[col], errors="coerce")
        return df

    def predict(self, records: list[dict[str, Any]]) -> list[float]:
        """Run inference and return predicted separation in yards."""
        if not self.is_loaded:
            raise RuntimeError("Model bundle is not loaded.")
        df = self.prepare_dataframe(records)
        preds = self.model.predict(df)
        return [round(float(p), 4) for p in preds]


model_bundle = ModelBundle()
