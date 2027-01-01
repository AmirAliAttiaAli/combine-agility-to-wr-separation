from __future__ import annotations

from typing import Literal, Optional

from pydantic import BaseModel, Field


RouteType = Literal[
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
    "WHEEL",
]


class SeparationFeatures(BaseModel):
    """Input features matching model_metadata.json['input_cols']."""

    combine_height: Optional[float] = Field(None, ge=60.0, le=85.0, description="Height in inches")
    combine_weight: Optional[float] = Field(None, ge=140.0, le=270.0, description="Weight in lbs")
    hand_size: Optional[float] = Field(None, ge=6.0, le=13.0, description="Hand size in inches")
    arm_length: Optional[float] = Field(None, ge=25.0, le=40.0, description="Arm length in inches")
    wing_span: Optional[float] = Field(None, ge=60.0, le=90.0, description="Wingspan in inches")
    ten_yd_split: Optional[float] = Field(None, ge=1.2, le=2.5, description="10-yard split in seconds")
    forty: Optional[float] = Field(None, ge=4.0, le=5.5, description="40-yard dash in seconds")
    vertical: Optional[float] = Field(None, ge=20.0, le=50.0, description="Vertical jump in inches")
    broad_jump: Optional[float] = Field(None, ge=80.0, le=150.0, description="Broad jump in inches")
    three_cone: Optional[float] = Field(None, ge=6.0, le=9.0, description="3-cone drill in seconds")
    short_shuttle: Optional[float] = Field(None, ge=3.5, le=5.5, description="20-yard shuttle in seconds")
    bench_reps: Optional[float] = Field(None, ge=0.0, le=45.0, description="225-lb bench press reps")
    ngs_athleticism_score: Optional[float] = Field(None, ge=0.0, le=100.0)
    ngs_college_production_score: Optional[float] = Field(None, ge=0.0, le=100.0)
    ngs_final_score: Optional[float] = Field(None, ge=0.0, le=100.0)

    # Missingness flags (auto-derived if omitted)
    forty_missing: Optional[int] = Field(None, ge=0, le=1)
    vertical_missing: Optional[int] = Field(None, ge=0, le=1)
    broad_jump_missing: Optional[int] = Field(None, ge=0, le=1)
    three_cone_missing: Optional[int] = Field(None, ge=0, le=1)
    short_shuttle_missing: Optional[int] = Field(None, ge=0, le=1)
    bench_reps_missing: Optional[int] = Field(None, ge=0, le=1)

    cushion: Optional[float] = Field(None, ge=0.0, le=25.0, description="Defender cushion at snap in yards")
    cushion_missing: Optional[int] = Field(None, ge=0, le=1)
    route_ran: Optional[RouteType] = Field(None, description="Route ran by the receiver")


class PredictionResponse(BaseModel):
    predicted_separation_yards: float
    model_name: str
    winning_track: str


class BatchPredictionRequest(BaseModel):
    items: list[SeparationFeatures] = Field(..., min_length=1, max_length=1000)


class BatchPredictionResponse(BaseModel):
    predictions: list[float]
    count: int
    model_name: str
    winning_track: str


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_name: str | None = None
