"""Generate precomputed Football Insights 1 & 2 JSON files from wr_separation_ml_ready.parquet."""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd
from scipy import stats


REPO_ROOT = Path(__file__).resolve().parent.parent.parent
PARQUET_PATH = REPO_ROOT / "Data" / "wr_separation_ml_ready.parquet"
OUT_DIR = REPO_ROOT / "backend" / "data"

INSIGHT1_FEATURES: list[tuple[str, str, str, str]] = [
    ("forty", "40-Yard Dash", "traditional", "sec"),
    ("ten_yd_split", "10-Yard Split", "traditional", "sec"),
    ("vertical", "Vertical Jump", "traditional", "in"),
    ("broad_jump", "Broad Jump", "traditional", "in"),
    ("three_cone", "3-Cone Drill", "traditional", "sec"),
    ("short_shuttle", "20-Yard Shuttle", "traditional", "sec"),
    ("bench_reps", "Bench Press Reps", "traditional", "reps"),
    ("combine_height", "Height", "traditional", "in"),
    ("combine_weight", "Weight", "traditional", "lbs"),
    ("ngs_athleticism_score", "NGS Athleticism Score", "ngs", "score"),
    ("ngs_college_production_score", "NGS College Production Score", "ngs", "score"),
    ("ngs_final_score", "NGS Final Score", "ngs", "score"),
    ("combine_forty_avg_speed_combine", "40-Yd Combine Avg Speed", "sensor_tracking", "yd/s"),
    ("combine_forty_best_max_speed_combine", "40-Yd Combine Max Speed", "sensor_tracking", "yd/s"),
    ("combine_gauntlet_avg_speed_combine", "Gauntlet Avg Speed", "sensor_tracking", "yd/s"),
    ("combine_shuttle_avg_speed_combine", "Shuttle Avg Speed", "sensor_tracking", "yd/s"),
    ("combine_three_cone_avg_speed_combine", "3-Cone Avg Speed", "sensor_tracking", "yd/s"),
]


def build_athletic_profile_insights(df: pd.DataFrame) -> dict:
    """Compute player-level Combine & sensor-tracking correlations with WR separation."""
    total_plays = int(len(df))
    unique_wrs = int(df["nfl_id"].nunique())

    # Aggregate to player level to avoid treating repeated plays from the same WR as independent
    player_agg = (
        df.groupby("nfl_id", as_index=False)
        .agg(
            display_name=("display_name", "first"),
            play_count=("separation_at_pass_forward", "size"),
            mean_separation=("separation_at_pass_forward", "mean"),
        )
    )

    feature_results = []
    for col, label, category, unit in INSIGHT1_FEATURES:
        if col not in df.columns:
            continue

        player_feat = df.groupby("nfl_id", as_index=False)[col].first()
        merged = player_agg.merge(player_feat, on="nfl_id").dropna(subset=[col, "mean_separation"])

        n_wrs = int(len(merged))
        missing_wrs = unique_wrs - n_wrs
        n_plays = int(merged["play_count"].sum())

        if n_wrs >= 3 and merged[col].nunique() > 1:
            r_val, r_p = stats.pearsonr(merged[col], merged["mean_separation"])
            rho_val, rho_p = stats.spearmanr(merged[col], merged["mean_separation"])
        else:
            r_val, r_p, rho_val, rho_p = np.nan, np.nan, np.nan, np.nan

        scatter_points = [
            {
                "nfl_id": int(row.nfl_id),
                "display_name": str(row.display_name),
                "x": round(float(getattr(row, col)), 4),
                "mean_separation": round(float(row.mean_separation), 4),
                "play_count": int(row.play_count),
            }
            for row in merged.itertuples(index=False)
        ]

        feature_results.append(
            {
                "feature": col,
                "label": label,
                "category": category,
                "unit": unit,
                "unique_wrs": n_wrs,
                "missing_wrs": missing_wrs,
                "total_plays": n_plays,
                "feature_mean": round(float(merged[col].mean()), 4) if n_wrs else None,
                "feature_std": round(float(merged[col].std(ddof=1)), 4) if n_wrs > 1 else None,
                "feature_min": round(float(merged[col].min()), 4) if n_wrs else None,
                "feature_max": round(float(merged[col].max()), 4) if n_wrs else None,
                "player_level_pearson_r": round(float(r_val), 4) if np.isfinite(r_val) else None,
                "player_level_pearson_p": round(float(r_p), 4) if np.isfinite(r_p) else None,
                "player_level_spearman_rho": round(float(rho_val), 4) if np.isfinite(rho_val) else None,
                "player_level_spearman_p": round(float(rho_p), 4) if np.isfinite(rho_p) else None,
                "scatter_points": scatter_points,
            }
        )

    return {
        "target": "separation_at_pass_forward",
        "analysis_unit": "player_level_mean_separation (nfl_id)",
        "total_plays": total_plays,
        "unique_wrs": unique_wrs,
        "overall_mean_separation": round(float(df["separation_at_pass_forward"].mean()), 4),
        "overall_median_separation": round(float(df["separation_at_pass_forward"].median()), 4),
        "overall_std_separation": round(float(df["separation_at_pass_forward"].std(ddof=1)), 4),
        "features": feature_results,
        "limitations": [
            "Correlations are computed at the WR player level (mean separation per nfl_id) to account for repeated plays.",
            "Observed correlations do not imply causation; route mix, defender skill, coverage shell, and QB timing are unobserved.",
            "Several Combine drills and sensor-tracking drills have missing WR observations.",
        ],
    }


def build_route_insights(df: pd.DataFrame) -> dict:
    """Compute route-level separation distributions and sample-size flags."""
    valid = df.dropna(subset=["route_ran", "separation_at_pass_forward"]).copy()
    excluded_count = int(len(df) - len(valid))

    min_plays_threshold = 500
    min_wrs_threshold = 30

    routes = []
    for route_name, grp in valid.groupby("route_ran", observed=True):
        sep = grp["separation_at_pass_forward"]
        total_plays = int(len(grp))
        unique_wrs = int(grp["nfl_id"].nunique())
        routes.append(
            {
                "route_ran": str(route_name),
                "total_plays": total_plays,
                "unique_wrs": unique_wrs,
                "mean": round(float(sep.mean()), 4),
                "median": round(float(sep.median()), 4),
                "std": round(float(sep.std(ddof=1)), 4),
                "p25": round(float(sep.quantile(0.25)), 4),
                "p75": round(float(sep.quantile(0.75)), 4),
                "min": round(float(sep.min()), 4),
                "max": round(float(sep.max()), 4),
                "small_sample_flag": bool(total_plays < min_plays_threshold or unique_wrs < min_wrs_threshold),
            }
        )

    routes.sort(key=lambda r: r["mean"], reverse=True)

    return {
        "target": "separation_at_pass_forward",
        "total_plays": int(len(valid)),
        "excluded_missing_count": excluded_count,
        "unique_wrs": int(valid["nfl_id"].nunique()),
        "small_sample_rule": f"total_plays < {min_plays_threshold} or unique_wrs < {min_wrs_threshold}",
        "routes": routes,
        "limitations": [
            "Route-level separation differences reflect play design, defender cushion, and player mix rather than causal route effects.",
            "Routes flagged with small_sample_flag have fewer plays or fewer unique WRs and should be interpreted cautiously.",
        ],
    }


COMBINE_PRESET_COLS: tuple[str, ...] = (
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
)


def build_player_presets(df: pd.DataFrame) -> dict:
    """Build per-WR Combine presets so the frontend can auto-fill prediction forms."""
    agg_dict: dict[str, tuple[str, str]] = {
        "display_name": ("display_name", "first"),
        "draft_year": ("draft_year", "first"),
        "play_count": ("separation_at_pass_forward", "size"),
        "mean_separation": ("separation_at_pass_forward", "mean"),
        "avg_cushion": ("cushion", "mean"),
    }
    for col in COMBINE_PRESET_COLS:
        if col in df.columns:
            agg_dict[col] = (col, "first")

    grouped = df.groupby("nfl_id", as_index=False).agg(**agg_dict)
    grouped = grouped.sort_values("display_name", kind="mergesort")

    players = []
    for row in grouped.itertuples(index=False):
        combine_features = {}
        for col in COMBINE_PRESET_COLS:
            val = getattr(row, col, np.nan)
            combine_features[col] = round(float(val), 4) if pd.notna(val) else None

        draft_val = getattr(row, "draft_year", np.nan)
        avg_cushion = getattr(row, "avg_cushion", np.nan)
        players.append(
            {
                "nfl_id": int(row.nfl_id),
                "display_name": str(row.display_name),
                "draft_year": int(draft_val) if pd.notna(draft_val) else None,
                "play_count": int(row.play_count),
                "mean_separation": round(float(row.mean_separation), 4),
                "avg_cushion": round(float(avg_cushion), 4) if pd.notna(avg_cushion) else None,
                "combine_features": combine_features,
            }
        )

    return {"count": len(players), "players": players}


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    df = pd.read_parquet(PARQUET_PATH)

    athletic_insights = build_athletic_profile_insights(df)
    route_insights = build_route_insights(df)
    player_presets = build_player_presets(df)

    (OUT_DIR / "insights_athletic_profile.json").write_text(
        json.dumps(athletic_insights, indent=2), encoding="utf-8"
    )
    (OUT_DIR / "insights_routes.json").write_text(
        json.dumps(route_insights, indent=2), encoding="utf-8"
    )
    (OUT_DIR / "player_presets.json").write_text(
        json.dumps(player_presets, indent=2), encoding="utf-8"
    )
    print(f"Generated insights in {OUT_DIR}")
    print(f"  - athletic features: {len(athletic_insights['features'])}")
    print(f"  - routes: {len(route_insights['routes'])}")
    print(f"  - player presets: {player_presets['count']}")


if __name__ == "__main__":
    main()
