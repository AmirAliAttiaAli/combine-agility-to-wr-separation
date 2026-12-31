# WR Separation Prediction API — Frontend Integration & API Specifications

This document is the complete contract for the **WR Separation Prediction Backend** (`FastAPI`). It covers base configuration, every endpoint, request/response schemas, validation rules, error formats, and model caveats needed by the frontend team.

---

## 1. General Information

| Item | Value |
|---|---|
| **Framework** | FastAPI (Python 3.12) |
| **API Version** | `1.0.0` |
| **Local Base URL** | `http://localhost:8000` |
| **Interactive Swagger UI** | `GET /docs` |
| **ReDoc UI** | `GET /redoc` |
| **OpenAPI JSON Schema** | `GET /openapi.json` |
| **Content-Type** | `application/json` |
| **Authentication** | None (currently open; add auth headers here if introduced later) |
| **CORS** | Configurable via `CORS_ORIGINS` env var (defaults to `*`, allowing all origins, methods, and headers) |

---

## 2. Endpoints Overview

| Method | Path | Purpose | Query Params | Path Params | Request Body |
|---|---|---|---|---|---|
| `GET` | `/health` | Service & model readiness check | None | None | None |
| `GET` | `/metadata` | Model info, test metrics, input columns, valid `route_ran` values | None | None | None |
| `POST` | `/predict` | Predict separation (yards) for a single play | None | None | `SeparationFeatures` JSON |
| `POST` | `/predict/batch` | Predict separation (yards) for 1–1,000 plays | None | None | `BatchPredictionRequest` JSON |
| `GET` | `/insights/athletic-profile` | Precomputed Football Insight 1 (Combine & tracking vs. separation) | None | None | None |
| `GET` | `/insights/routes` | Precomputed Football Insight 2 (Route-level separation stats) | None | None | None |
| `GET` | `/players` | WR Combine presets for auto-filling prediction forms | `search` (optional) | None | None |

---

## 3. Endpoint Specifications

### 3.1 `GET /health`

Checks whether the API server is running and the ML pipeline (`winning_model_pipeline.joblib`) is loaded into memory.

- **Query Parameters:** None
- **Path Parameters:** None
- **Request Body:** None

#### Responses

- **`200 OK`**
  ```json
  {
    "status": "ok",
    "model_loaded": true,
    "model_name": "XGBoost (log1p Duan)"
  }
  ```
  - `status` (`string`): `"ok"` when `model_loaded` is `true`, otherwise `"degraded"`.
  - `model_loaded` (`boolean`): Whether the `.joblib` pipeline is ready for inference.
  - `model_name` (`string | null`): Name of the loaded winning model.

---

### 3.2 `GET /metadata`

Returns model training metadata, evaluation metrics on the locked test set, expected input column names, caveats, and the exact list of supported `route_ran` categories (ideal for populating frontend dropdowns and displaying model info cards).

- **Query Parameters:** None
- **Path Parameters:** None
- **Request Body:** None

#### Responses

- **`200 OK`**
  ```json
  {
    "branch": "feature/modeling_merge_Omar&Amir",
    "target": "separation_at_pass_forward",
    "fit_data": "train+val (88 WRs, 31,946 rows)",
    "train_rows": 25173,
    "val_rows": 6773,
    "test_rows": 5512,
    "train_iqr_upper_bound": 8.56681060791017,
    "native_categorical_route_ran": true,
    "duan_log1p_smearing": true,
    "winning_model_file": "winning_model_pipeline.joblib",
    "winning_track": "trad_plus_context",
    "winning_model": "XGBoost (log1p Duan)",
    "winning_params": {
      "subsample": 0.7,
      "reg_lambda": 10.0,
      "n_estimators": 250,
      "min_child_weight": 60,
      "max_depth": 3,
      "learning_rate": 0.03,
      "colsample_bytree": 0.8
    },
    "selection_criterion": "Lowest Train 5-fold GroupKFold OOF RMSE among Combine-inclusive tracks (zero test-set peeking)",
    "winning_model_test_metrics": {
      "MAE": 1.471,
      "MedAE": 1.2171,
      "RMSE": 1.9231,
      "R2": 0.2016,
      "Bias": -0.0476,
      "MAE_norm": 1.3831,
      "RMSE_norm": 1.7224,
      "R2_norm": 0.167,
      "MAE_out": 5.6326,
      "RMSE_out": 6.1933,
      "Player_r": 0.7917,
      "Player_rho": 0.7912,
      "Player_MAE": 0.1808
    },
    "input_cols": [
      "combine_height",
      "combine_weight",
      "hand_size",
      "arm_length",
      "wing_span",
      "ten_yd_split",
      "forty",
      "vertical",
      "broad_jump",
      "three_cone",
      "short_shuttle",
      "bench_reps",
      "ngs_athleticism_score",
      "ngs_college_production_score",
      "ngs_final_score",
      "forty_missing",
      "vertical_missing",
      "broad_jump_missing",
      "three_cone_missing",
      "short_shuttle_missing",
      "bench_reps_missing",
      "cushion",
      "cushion_missing",
      "route_ran"
    ],
    "caveats": [
      "Conditional handoff: route_ran is post-snap/route-level; confirm prediction timestamp before production use.",
      "cushion timestamp relative to prediction time still requires confirmation.",
      "119 raw WR Combine records vs 104 final WRs reconciliation remains open.",
      "Note: check final_test_results.csv to compare Context-Only (3 cols) vs Combine+Context on the single 16-player test set."
    ],
    "route_categories": [
      "ANGLE",
      "CORNER",
      "CROSS",
      "FLAT",
      "GO",
      "HITCH",
      "IN",
      "OUT",
      "POST",
      "SCREEN",
      "SLANT",
      "WHEEL"
    ]
  }
  ```

- **`503 Service Unavailable`** (if the model failed to load)
  ```json
  {
    "detail": "Model not loaded"
  }
  ```

---

### 3.3 `POST /predict`

Predicts a wide receiver's separation at pass forward (in **yards**) for a single play.

- **Query Parameters:** None
- **Path Parameters:** None
- **Headers:** `Content-Type: application/json`

#### Request Body (`SeparationFeatures`)

All fields are **optional** (`null` or omitted fields are handled natively by XGBoost). If any `*_missing` flag is omitted (`null`), the backend **automatically derives it** (`1` if the corresponding drill/cushion value is `null`, `0` otherwise).

| Field | Type | Required | Constraints | Unit / Allowed Values | Description |
|---|---|---|---|---|---|
| `combine_height` | `float \| null` | No | `60.0 <= x <= 85.0` | inches | Player height |
| `combine_weight` | `float \| null` | No | `140.0 <= x <= 270.0` | lbs | Player weight |
| `hand_size` | `float \| null` | No | `6.0 <= x <= 13.0` | inches | Hand size |
| `arm_length` | `float \| null` | No | `25.0 <= x <= 40.0` | inches | Arm length |
| `wing_span` | `float \| null` | No | `60.0 <= x <= 90.0` | inches | Wingspan |
| `ten_yd_split` | `float \| null` | No | `1.2 <= x <= 2.5` | seconds | 10-yard split time |
| `forty` | `float \| null` | No | `4.0 <= x <= 5.5` | seconds | 40-yard dash time |
| `vertical` | `float \| null` | No | `20.0 <= x <= 50.0` | inches | Vertical jump |
| `broad_jump` | `float \| null` | No | `80.0 <= x <= 150.0` | inches | Broad jump |
| `three_cone` | `float \| null` | No | `6.0 <= x <= 9.0` | seconds | 3-cone drill time |
| `short_shuttle` | `float \| null` | No | `3.5 <= x <= 5.5` | seconds | 20-yard shuttle time |
| `bench_reps` | `float \| null` | No | `0.0 <= x <= 45.0` | reps | 225-lb bench press reps |
| `ngs_athleticism_score` | `float \| null` | No | `0.0 <= x <= 100.0` | score (0–100) | Next Gen Stats athleticism score |
| `ngs_college_production_score` | `float \| null` | No | `0.0 <= x <= 100.0` | score (0–100) | Next Gen Stats college production score |
| `ngs_final_score` | `float \| null` | No | `0.0 <= x <= 100.0` | score (0–100) | Next Gen Stats overall score |
| `forty_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `forty` if omitted |
| `vertical_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `vertical` if omitted |
| `broad_jump_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `broad_jump` if omitted |
| `three_cone_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `three_cone` if omitted |
| `short_shuttle_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `short_shuttle` if omitted |
| `bench_reps_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `bench_reps` if omitted |
| `cushion` | `float \| null` | No | `0.0 <= x <= 25.0` | yards | Defender cushion at snap |
| `cushion_missing` | `int \| null` | No | `0` or `1` | flag | Auto-derived from `cushion` if omitted |
| `route_ran` | `string \| null` | No | Enum (see below) | route name | Route ran by the receiver |

**Allowed `route_ran` values (case-sensitive in schema):**
`ANGLE`, `CORNER`, `CROSS`, `FLAT`, `GO`, `HITCH`, `IN`, `OUT`, `POST`, `SCREEN`, `SLANT`, `WHEEL`

#### Example Request

```json
{
  "combine_height": 73.0,
  "combine_weight": 205.0,
  "hand_size": 9.5,
  "arm_length": 32.0,
  "wing_span": 77.0,
  "ten_yd_split": 1.52,
  "forty": 4.44,
  "vertical": 36.5,
  "broad_jump": 124.0,
  "three_cone": 6.88,
  "short_shuttle": 4.18,
  "bench_reps": 14.0,
  "ngs_athleticism_score": 82.0,
  "ngs_college_production_score": 78.0,
  "ngs_final_score": 80.0,
  "cushion": 5.5,
  "route_ran": "SLANT"
}
```

#### Responses

- **`200 OK`**
  ```json
  {
    "predicted_separation_yards": 2.9335,
    "model_name": "XGBoost (log1p Duan)",
    "winning_track": "trad_plus_context"
  }
  ```
  - `predicted_separation_yards` (`float`): Predicted separation in yards, rounded to 4 decimal places and clamped to `>= 0.0`.
  - `model_name` (`string`): Active model name.
  - `winning_track` (`string`): Active feature track (`"trad_plus_context"`).

- **`422 Unprocessable Entity`** (e.g., out-of-range numeric value or invalid `route_ran`)
  ```json
  {
    "detail": [
      {
        "type": "literal_error",
        "loc": ["body", "route_ran"],
        "msg": "Input should be 'ANGLE', 'CORNER', 'CROSS', 'FLAT', 'GO', 'HITCH', 'IN', 'OUT', 'POST', 'SCREEN', 'SLANT' or 'WHEEL'",
        "input": "INVALID_ROUTE"
      }
    ]
  }
  ```

- **`503 Service Unavailable`**
  ```json
  {
    "detail": "Model not loaded"
  }
  ```

---

### 3.4 `POST /predict/batch`

Runs predictions for multiple plays in a single request (e.g., comparing all 12 routes for one player, or scoring a multi-play table).

- **Query Parameters:** None
- **Path Parameters:** None
- **Headers:** `Content-Type: application/json`

#### Request Body (`BatchPredictionRequest`)

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `items` | `SeparationFeatures[]` | Yes | `1 <= length <= 1000` | List of play feature objects |

#### Example Request

```json
{
  "items": [
    {
      "combine_height": 73.0,
      "combine_weight": 205.0,
      "forty": 4.44,
      "cushion": 5.5,
      "route_ran": "SLANT"
    },
    {
      "combine_height": 73.0,
      "combine_weight": 205.0,
      "forty": 4.44,
      "cushion": 6.0,
      "route_ran": "GO"
    }
  ]
}
```

#### Responses

- **`200 OK`**
  ```json
  {
    "predictions": [2.8412, 2.1945],
    "count": 2,
    "model_name": "XGBoost (log1p Duan)",
    "winning_track": "trad_plus_context"
  }
  ```
  - `predictions` (`float[]`): Predicted separation in yards for each item, in the exact input order.
  - `count` (`int`): Number of predictions returned.
  - `model_name` (`string`): Active model name.
  - `winning_track` (`string`): Active feature track.

- **`422 Unprocessable Entity`**: Returned if `items` is empty (`[]`), exceeds `1000` items, or any item fails field validation.
- **`503 Service Unavailable`**: Returned if the model is not loaded.

---

### 3.5 `GET /insights/athletic-profile`

Returns precomputed analysis outputs for **Football Insight 1 (Athletic Profile vs. NFL Separation)** so the frontend can render correlation summaries, scatter/trend charts, sample sizes, unique-WR counts, and football findings without running heavy queries in the UI.

- **Query Parameters:** None
- **Path Parameters:** None
- **Request Body:** None
- **Backing File:** `backend/data/insights_athletic_profile.json` (override path via `INSIGHTS_DIR` env var)

#### Responses

- **`200 OK`**
  ```json
  {
    "target": "separation_at_pass_forward",
    "analysis_unit": "player_level_mean_separation (nfl_id)",
    "total_plays": 37458,
    "unique_wrs": 104,
    "overall_mean_separation": 3.0638,
    "overall_median_separation": 2.57,
    "overall_std_separation": 2.1869,
    "features": [
      {
        "feature": "forty",
        "label": "40-Yard Dash",
        "category": "traditional",
        "unit": "sec",
        "unique_wrs": 98,
        "missing_wrs": 6,
        "total_plays": 35912,
        "feature_mean": 4.469,
        "feature_std": 0.0884,
        "feature_min": 4.21,
        "feature_max": 4.65,
        "player_level_pearson_r": -0.145,
        "player_level_pearson_p": 0.1541,
        "player_level_spearman_rho": -0.1522,
        "player_level_spearman_p": 0.1345,
        "scatter_points": [
          {
            "nfl_id": 41233,
            "display_name": "Example WR",
            "x": 4.44,
            "mean_separation": 3.12,
            "play_count": 410
          }
        ]
      }
    ],
    "limitations": [
      "Correlations are computed at the WR player level (mean separation per nfl_id) to account for repeated plays."
    ]
  }
  ```
- **`503 Service Unavailable`** — Returned if `insights_athletic_profile.json` is missing.

---

### 3.6 `GET /insights/routes`

Returns precomputed analysis outputs for **Football Insight 2 (Route-Specific Separation)** — per-route (`route_ran`) play counts, unique WR counts, mean, median, std, P25, P75, small-sample flags, distribution chart data, and football findings.

- **Query Parameters:** None
- **Path Parameters:** None
- **Request Body:** None
- **Backing File:** `backend/data/insights_routes.json` (override path via `INSIGHTS_DIR` env var)

#### Responses

- **`200 OK`**
  ```json
  {
    "target": "separation_at_pass_forward",
    "total_plays": 37458,
    "excluded_missing_count": 0,
    "unique_wrs": 104,
    "small_sample_rule": "total_plays < 500 or unique_wrs < 30",
    "routes": [
      {
        "route_ran": "SCREEN",
        "total_plays": 1130,
        "unique_wrs": 93,
        "mean": 6.5239,
        "median": 6.49,
        "std": 2.948,
        "p25": 4.35,
        "p75": 8.62,
        "min": 0.12,
        "max": 18.4,
        "small_sample_flag": false
      }
    ],
    "limitations": [
      "Route-level separation differences reflect play design, defender cushion, and player mix rather than causal route effects."
    ]
  }
  ```
- **`503 Service Unavailable`** — Returned if `insights_routes.json` is missing.

---

### 3.7 `GET /players`

Returns precomputed Combine & NGS profiles for all **104 WRs** in the dataset so the frontend can provide a player dropdown/autocomplete to auto-fill the `POST /predict` form.

- **Query Parameters:**
  - `search` (`string`, optional): Case-insensitive substring filter on `display_name` (e.g., `/players?search=chase`).
- **Path Parameters:** None
- **Request Body:** None

#### Responses

- **`200 OK`**
  ```json
  {
    "count": 1,
    "players": [
      {
        "nfl_id": 53434,
        "display_name": "Example WR",
        "draft_year": 2021,
        "play_count": 480,
        "mean_separation": 3.1245,
        "avg_cushion": 5.84,
        "combine_features": {
          "combine_height": 72.0,
          "combine_weight": 201.0,
          "hand_size": 9.63,
          "arm_length": 30.75,
          "wing_span": 75.0,
          "ten_yd_split": 1.54,
          "forty": 4.38,
          "vertical": 41.0,
          "broad_jump": 132.0,
          "three_cone": 7.0,
          "short_shuttle": 4.19,
          "bench_reps": 23.0,
          "ngs_athleticism_score": 88.0,
          "ngs_college_production_score": 84.0,
          "ngs_final_score": 86.0
        }
      }
    ]
  }
  ```
- **`503 Service Unavailable`** — Returned if `player_presets.json` is missing.

---

## 4. Verified Sample Test Cases (For Frontend E2E Verification)

The frontend team can use these exact payloads against `POST /predict` to verify end-to-end integration against the locked model:

| Case | Payload | Expected `predicted_separation_yards` |
|---|---|---:|
| **Complete Combine + `SLANT`** | `{"combine_height": 73.0, "combine_weight": 205.0, "hand_size": 9.5, "arm_length": 32.0, "wing_span": 77.0, "ten_yd_split": 1.52, "forty": 4.44, "vertical": 36.5, "broad_jump": 124.0, "three_cone": 6.88, "short_shuttle": 4.18, "bench_reps": 14.0, "ngs_athleticism_score": 82.0, "ngs_college_production_score": 78.0, "ngs_final_score": 80.0, "cushion": 5.5, "route_ran": "SLANT"}` | `2.9335` |
| **Minimal Context-Only (`GO`, all Combine missing)** | `{"cushion": 6.0, "route_ran": "GO"}` | `2.3317` |
| **Partial Combine + `HITCH`** | `{"combine_height": 71.0, "combine_weight": 190.0, "forty": 4.38, "cushion": 7.5, "route_ran": "HITCH"}` | `3.0785` |

---

## 5. Important Frontend UX & Domain Notes

1. **Recommended UI Form Grouping:**
   - **Primary Play Context Inputs:** `route_ran` (dropdown from `GET /metadata` -> `route_categories`) and `cushion` (numeric yards).
   - **Optional Athletic / Combine Inputs:** Height, weight, hand size, arm length, wingspan, 10-yd split, 40-yd dash, vertical, broad jump, 3-cone, short shuttle, bench reps, and NGS scores. Leave blank/`null` if unknown.
   - **Hidden / Auto-Derived Fields:** Do not expose `*_missing` flags in the UI form — the backend sets them automatically when the corresponding drill or `cushion` is `null`.
2. **Route-conditional model:** Because the model uses `route_ran` and `cushion`, it evaluates expected separation *given* a route and snap cushion (rather than pre-draft-only projection).
3. **Expected accuracy context (for UI tooltips/disclaimers):**
   - Play-level: `RMSE = 1.9231 yd`, `MAE = 1.4710 yd`, `R² = 0.2016` (play-by-play NFL tracking has high inherent variance due to unseen coverage/defender/QB timing).
   - Player-level ranking: `Player r = 0.7917`, `Player MAE = 0.1808 yd`.
