# WR Separation Prediction Backend

FastAPI service wrapping the finalized route-conditional WR separation model (`winning_model_pipeline.joblib`, XGBoost `log1p` + Duan smearing).

## Endpoints
- `GET /health` — Service & model load status
- `GET /metadata` — Model metadata, test metrics, input columns, and valid `route_ran` categories
- `POST /predict` — Single play separation prediction (yards)
- `POST /predict/batch` — Batch predictions (1–1000 items)

## Run Locally

From `backend/`:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Interactive Swagger docs: `http://localhost:8000/docs`

## Run Tests

From `backend/`:

```bash
python -m unittest discover -s tests -v
```

## Build & Run with Docker

Build from the **repository root** (so `ML TEAM/Models/` is included in the build context):

```bash
docker build -f backend/Dockerfile -t wr-separation-api .
docker run -p 8000:8000 wr-separation-api
```
