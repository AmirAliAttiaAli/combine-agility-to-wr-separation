# Insight 2 — Route-Specific Separation Analysis

**NFL Big Data Bowl 2027 | Data Engineering & Analytics | Completed on supplied snapshot**

## Executive conclusion

Observed WR separation varies substantially across the 12 recorded routes. SCREEN and FLAT have the highest mean and median separation. GO has the lowest mean and median, despite being the most frequent route. IN has the smallest sample standard deviation, while GO has the narrowest middle-50% spread (IQR); consistency therefore depends on the spread metric. The overall route differences remain statistically detectable after accounting for repeated observations from the same player. These are descriptive associations, not evidence that changing route type causes a receiver to become more open.

## Dataset and eligibility

- Source: `analytics.wr_separation_ml_ready` in the updated PostgreSQL backup.
- Grain: one registered WR per game-play; unique key `(game_id, play_id, nfl_id)`.
- 37,458 observations across 104 WRs, 932 games and 31,453 distinct game-plays (2023–2025).
- 12 distinct source route labels. No labels were merged, and no rows were excluded: 0 missing route labels, 0 missing targets and 0 duplicate keys.
- Separation is measured at pass-forward in yards, following the supplied research guide and project dashboard. Values range from 0.092 to 17.716 yards, with no negative/non-finite observations.
- Overall play-weighted mean: 3.072 yards; median: 2.580 yards.
- Python counts and means matched the user's PostgreSQL outputs (means compared at their reported three-decimal precision). The displayed dashboard route counts and rounded means are also consistent with this export.
- Player counts are non-additive across routes; the same WR contributes to multiple groups.

## Route-level results

| Route | Plays | Distinct WRs | Mean (yd) | Median (yd) | SD (yd) | P25 | P75 | IQR | 95% CI for mean | Sample flag |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| SCREEN | 1,130 | 90 | 6.524 | 6.404 | 2.540 | 4.898 | 7.992 | 3.094 | 6.215–6.833 | — |
| FLAT | 1,019 | 84 | 4.485 | 4.053 | 2.645 | 2.511 | 5.999 | 3.489 | 4.208–4.763 | — |
| ANGLE | 23 | 13 | 4.057 | 3.436 | 2.392 | 2.160 | 6.575 | 4.415 | 2.986–5.129 | Small |
| WHEEL | 55 | 22 | 3.680 | 3.056 | 2.183 | 1.987 | 4.878 | 2.892 | 2.743–4.616 | Small |
| CROSS | 4,557 | 101 | 3.308 | 2.804 | 2.201 | 1.616 | 4.432 | 2.816 | 3.188–3.428 | — |
| HITCH | 6,120 | 103 | 3.058 | 2.700 | 1.955 | 1.409 | 4.317 | 2.909 | 2.985–3.131 | — |
| OUT | 3,623 | 101 | 3.023 | 2.611 | 1.928 | 1.477 | 4.115 | 2.638 | 2.933–3.112 | — |
| POST | 3,692 | 101 | 2.948 | 2.594 | 1.828 | 1.452 | 4.067 | 2.615 | 2.858–3.039 | — |
| IN | 4,101 | 103 | 2.930 | 2.623 | 1.773 | 1.499 | 3.981 | 2.482 | 2.848–3.012 | — |
| CORNER | 2,926 | 100 | 2.917 | 2.512 | 1.925 | 1.239 | 4.229 | 2.991 | 2.839–2.996 | — |
| SLANT | 2,641 | 98 | 2.776 | 2.171 | 1.977 | 1.192 | 3.939 | 2.747 | 2.668–2.883 | — |
| GO | 7,571 | 103 | 2.553 | 1.931 | 1.845 | 1.164 | 3.499 | 2.336 | 2.479–2.627 | — |

## Football interpretation

1. **SCREEN and FLAT:** SCREEN averages 6.524 yards (1,130 observations, 90 WRs), and FLAT averages 4.485 yards (1,019 observations, 84 WRs). These patterns are compatible with short-route/play-design contexts that give receivers space, but they cannot establish why the separation occurred. SCREEN has higher available mean cushion (7.847 yards) than FLAT (6.318) and GO (5.564); pre-snap spacing may be relevant, although this is incomplete contextual data.
2. **GO:** The mean of 2.553 yards and median of 1.931 yards are the lowest of the 12 routes, supported by 7,571 observations from 103 WRs. Deep-route coverage and throw timing may contribute; the target is separation at pass-forward, not at reception. No claim about catch rate, route quality or causal effect follows.
3. **Intermediate route groups:** CROSS (3.308), HITCH (3.058), OUT (3.023), POST (2.948), IN (2.930) and CORNER (2.917) cluster around the overall mean, with substantial samples and overlapping distributions.
4. **Consistency:** IN (SD 1.773; 4,101 observations, 103 WRs) has the lowest standard deviation. GO has the smallest IQR (2.336 yards; 7,571 observations, 103 WRs), followed by IN (2.482). FLAT has the highest SD (2.645), while ANGLE has the widest IQR (4.415), based on only 23 observations. These measures describe spread, not a player's ability in isolation.
5. **Rare routes:** ANGLE (23 player-plays, 13 WRs) and WHEEL (55 player-plays, 22 WRs) are retained but flagged below 100 observations. Their cluster-robust intervals are relatively wide. Avoid firm conclusions or rankings from these sparse groups.

## Repeated-player statistical analysis

The 37,458 rows do not represent 37,458 independent receivers. Per-player observation counts range from 6 to 1,469 (median 226.5), and players run between 3 and 12 distinct route types. Naive independent-observations tests are therefore inappropriate.

The notebook fits OLS with one indicator for each route and no intercept, producing the observed play-weighted route means. It computes a player-clustered CR1 sandwich covariance and a joint Wald F test of equality of route means. Marginal 95% confidence intervals use a t reference distribution with 103 degrees of freedom. No individual pairwise significance claims are made.

- **All 12 routes:** 37,458 observations, 104 player clusters; F(11, 103) = 94.889, p = 1.007e-48.
- **Sensitivity: 10 routes with at least 100 observations:** 37,380 observations, 104 player clusters; F(9, 103) = 112.999, p = 2.974e-49.

The global null of equal observed route means is rejected under this approximate clustering framework (p < 0.001 in both analyses). This is not evidence that every route differs significantly from every other route, nor a causal result. The 100-observation threshold is a descriptive dashboard convention used for a sensitivity analysis only; all 12 routes remain in the main results.

## Limitations and recommended handling

- **Observation imbalance:** Frequently observed players contribute more to play-weighted results. Player-level clustering adjusts uncertainty for within-player dependence, but does not give players equal weight or adjust for their ability. Player-fixed-effect or player-weighted analyses could answer different follow-up questions.
- **Context and confounding:** Coverage, defender identity, formations, quarterback timing, game situation and route depth may influence separation and route selection. These are not controlled in the primary analysis. Players on the same game/play may also have correlated outcomes; clustering by player alone does not account for every such dependence.
- **Cushion availability:** 1,840 observations (4.91%) lack cushion; all ANGLE and WHEEL observations lack it. Other route means for cushion use available values only. No cushion is imputed and no record is removed on that basis. Missing cushion prevents a complete contextual adjustment.
- **Scope:** The cohort is the matched/target-available ML-ready sample, not every NFL WR play. The earlier audit identified one unmatched WR excluded from this analytical cohort; its effect is not evaluated in this export. Generalize cautiously.
- **Measurement:** The guide defines the target as distance to the nearest defender at pass-forward. The official competition measurement/defender-selection logic was not independently revalidated in this task.
- **Sample scarcity:** Use the orange small-sample marker for ANGLE and WHEEL and always show both play and distinct-player counts. Do not conflate an observed higher mean with stronger evidence.
- **Data handling:** No production table was modified, missing separation imputed, route labels merged, extreme values removed, or model tuned.

## Handoff and reproducibility

1. Extract the archive and open `insight_2_route_analysis.ipynb` from the project folder in Jupyter.
2. The notebook requires Python 3, pandas, NumPy, Matplotlib and SciPy (plus Jupyter for interactive notebook use). Install from the standard Python package registry if needed.
3. Run All to reproduce the summary, player-clustered inference, charts and strict JSON output. Notebook cells were executed on the supplied CSV for this handoff.
4. `sql_queries.sql` records read-only SQL used for schema, validation, discovery, aggregation and export. Queries 1, 3, 4 and 5 correspond to supplied outputs; expanded validation and optional corroboration queries are provided for repeatability. The Python analysis verifies the actual exported CSV locally; the SQL file was not independently executed against the remote database.
5. Frontend: use `outputs/chart_data.json` (route records sorted by descending mean). It includes numeric counts, mean, median, quartiles, SD, cluster intervals, sample flags, boxplot whiskers and outlier counts; unavailable cushion is JSON null. Do not read rounded chart labels as source data.
6. PNGs in `outputs/` are supplemental renderings; `data/route_summary.csv` provides the full-precision route-level statistics and `data/route_analysis_data.csv` is the unchanged supplied export. `data/route_discovery.csv` is a supplemental discovery output.

**Readiness:** Complete for the scoped route-specific analysis and frontend handoff on the supplied snapshot, subject to the documented analytical limitations. No causal conclusion or prediction model is claimed.
