FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    MODELS_DIR=/app/models

WORKDIR /app

# Install runtime dependencies
COPY backend/requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

# Copy backend application, precomputed insights data, and trained model bundle
COPY backend/app /app/app
COPY backend/data /app/data
COPY ["ML TEAM/Models/duan_regressor.py", "/app/models/duan_regressor.py"]
COPY ["ML TEAM/Models/winning_model_pipeline.joblib", "/app/models/winning_model_pipeline.joblib"]
COPY ["ML TEAM/Models/model_metadata.json", "/app/models/model_metadata.json"]

EXPOSE 8000

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
