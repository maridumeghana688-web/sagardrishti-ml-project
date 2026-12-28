# Backend service — production-ready slim image with geospatial system libs.
# Build context: repository root (.) so runtime data/model/report artifacts are bundled.
FROM python:3.11-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

# System deps for GeoPandas/Shapely/PostGIS client builds.
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    gdal-bin libgdal-dev \
    libgeos-dev libproj-dev libspatialindex-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /code

COPY backend/requirements.txt ./requirements.txt
RUN pip install --upgrade pip && pip install -r requirements.txt

COPY backend/app ./app
COPY data/reference/india_ports.parquet ./data/reference/india_ports.parquet
COPY data/ml/daily/sagardrishti_daily_master_training_final.parquet ./data/ml/daily/sagardrishti_daily_master_training_final.parquet
COPY data/ml/daily/daily_final_feature_set.json ./data/ml/daily/daily_final_feature_set.json
COPY data/predictions/daily_predictions.parquet ./data/predictions/daily_predictions.parquet
COPY models/daily_model_registry.json ./models/daily_model_registry.json
COPY reports/daily_feature_importance/global_importance.json ./reports/daily_feature_importance/global_importance.json

EXPOSE 8000

# Single worker by default; override CMD/replicas for production scaling.
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
