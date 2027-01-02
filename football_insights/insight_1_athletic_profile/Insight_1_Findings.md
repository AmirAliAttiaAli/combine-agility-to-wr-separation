# Insight 1 — Athletic Profile vs NFL Separation

## 1. Business Objective

Investigate whether pre-draft NFL Combine physical measurements and sensor-derived athletic measurements are associated with the average separation achieved by Wide Receivers (WRs) during NFL plays.

The purpose is to support data-informed WR scouting by identifying observable relationships between pre-draft athletic profiles and subsequent NFL separation performance.

**Business Question:**

Are traditional Combine measurements and sensor-tracking characteristics associated with the separation a WR achieves during NFL plays?

## 2. Analytical Dataset

| Item | Description |
|---|---|
| Target | `avg_separation` |
| Player Population | 104 WR players |
| Analytical Grain | One row per WR player |
| Traditional Features | 15 |
| Sensor Tracking Features | 71 |
| Total Features Analyzed | 86 |

The analysis uses player-level average separation rather than treating every NFL play as an independent player observation.

Sensor measurements were checked for consistency across each player's NFL play records before selecting one player-level value per feature.

Missing sensor measurements were excluded from the corresponding feature-level correlation calculations using the original missingness indicators. Imputed zeros were not treated as actual measurements.

**Important:** The sample size varies by feature depending on measurement availability.

## 3. Statistical Methodology

Two correlation methods were used:

- **Pearson Correlation:** Measures linear relationships.
- **Spearman Correlation:** Measures monotonic relationships using ranked observations.

For each feature, the analysis calculated:

- Correlation coefficient.
- Raw p-value.
- Available sample size (N).
- Benjamini-Hochberg False Discovery Rate (FDR)-adjusted p-value.

The statistical significance threshold was set to:

`alpha = 0.05`

FDR correction was initially applied separately to Traditional Combine and Sensor Tracking features.

An additional global FDR analysis was performed across all 86 features, separately for Pearson and Spearman tests.

The global FDR results were used to identify associations that remained statistically significant after accounting for multiple testing across both feature groups.

## 4. Traditional Combine Findings

### 4.1 Group-Specific FDR Results

Five features remained significant under both Pearson and Spearman after Traditional Combine-specific FDR correction:

| Feature | N | Pearson r | Spearman ρ |
|---|---:|---:|---:|
| Height | 104 | -0.390 | -0.417 |
| Weight | 104 | -0.387 | -0.413 |
| Hand Size | 104 | -0.324 | -0.307 |
| Arm Length | 104 | -0.318 | -0.344 |
| Wing Span | 104 | -0.310 | -0.340 |

Three Cone also showed a significant Spearman association after group-specific correction, but it did not remain significant under global FDR correction.

These results indicate negative associations between the five physical measurements and average NFL separation.

### 4.2 Global FDR Results

After correcting across all 86 features, the same five measurements remained statistically significant under both Pearson and Spearman.

| Feature | Pearson Global FDR | Spearman Global FDR |
|---|---:|---:|
| Height | 0.002142 | 0.000564 |
| Weight | 0.002142 | 0.000564 |
| Wing Span | 0.023004 | 0.008731 |
| Arm Length | 0.021651 | 0.008731 |
| Hand Size | 0.021651 | 0.025748 |

Three Cone and Vertical did not remain significant after global correction.

### 4.3 Interpretation

The five globally significant measurements showed negative associations with average NFL separation in this dataset.

Players with higher values on these measurements tended to have lower average separation in the observed sample.

These findings represent statistical associations, not causal effects. They should not be interpreted as evidence that greater height, weight, arm length, wing span, or hand size directly reduces a player's ability to create separation.

### 4.4 Scatter Plot Analysis

Scatter plots were generated to visually investigate the relationships between the five globally significant physical measurements and average NFL separation.

Each point represents one WR player, and the dashed line represents the fitted linear trend.

The plots help illustrate the direction, strength, and variability of the observed relationships.

**Visualizations:**

![Combine Height vs Average Separation](outputs/charts/combine_height_vs_avg_separation.png)

![Combine Weight vs Average Separation](outputs/charts/combine_weight_vs_avg_separation.png)

![Arm Length vs Average Separation](outputs/charts/arm_length_vs_avg_separation.png)

![Wing Span vs Average Separation](outputs/charts/wing_span_vs_avg_separation.png)

![Hand Size vs Average Separation](outputs/charts/hand_size_vs_avg_separation.png)

These scatter plots show the negative fitted trends reported in the correlation analysis. The visible spread around the fitted lines reinforces that the physical measurements do not fully explain player-to-player differences in average separation.

**Observed results:**

| Feature | Pearson r | Spearman ρ | Sample Size |
|---|---:|---:|---:|
| Combine Height | -0.390 | -0.417 | 104 |
| Combine Weight | -0.387 | -0.413 | 104 |
| Arm Length | -0.318 | -0.344 | 104 |
| Wing Span | -0.310 | -0.340 | 104 |
| Hand Size | -0.324 | -0.307 | 104 |

**Key Visual Observations:**

1. **Combine Height:** The scatter plot shows a moderate negative trend. Players with higher Combine height values generally tend to have lower average separation in this sample.

2. **Combine Weight:** A similar negative pattern is visible, although there is considerable variation among players with comparable weights.

3. **Arm Length:** The fitted trend is negative, indicating that higher arm-length measurements tend to be associated with lower average separation.

4. **Wing Span:** The plot also shows a negative trend, consistent with the correlation results.

5. **Hand Size:** A moderate negative association is visible, although the points remain dispersed around the fitted trend.

**Overall Interpretation:**

The visual patterns are consistent with the negative Pearson and Spearman correlations.

However, the points are not tightly concentrated around the fitted lines. This indicates that physical measurements alone do not explain all the differences in average NFL separation between players.

The scatter plots also show some observations with relatively high or low separation compared with other players having similar physical measurements.

These observations should not automatically be treated as invalid data points. They may reflect genuine player-level differences or other football-related factors.

**Important Statistical Considerations:**

- The fitted lines are descriptive and do not establish causation.
- A negative trend does not mean every player with a higher measurement will achieve lower separation.
- The scatter plots do not control for route types, defensive coverage, team context, or other football-related variables.
- The observed relationships should be interpreted alongside the correlation coefficients, FDR results, and multivariable regression analysis.

**Business Implication:**

Physical measurements can provide useful context when examining WR prospects, but they should not be used as standalone indicators of NFL separation ability.

## 5. Play Count Sensitivity Analysis

### 5.1 Objective

Assess whether the observed relationships between Traditional Combine measurements and average NFL separation were driven mainly by players with very limited NFL play exposure.

### 5.2 Experimental Setup

The primary analysis included all 104 WR players. Three additional experiments applied minimum play-count thresholds:

| Experiment | Minimum Plays | Players Included |
|---|---:|---:|
| Primary | No minimum threshold | 104 |
| Min_30 | 30 | 92 |
| Min_50 | 50 | 79 |
| Min_100 | 100 | 74 |

The same five physical measurements were examined in each experiment using Pearson and Spearman correlations, with Benjamini-Hochberg FDR correction applied within each experiment.

### 5.3 Results

The Spearman correlation coefficients for the five globally significant physical measurements in the primary analysis were compared with the sensitivity experiments:

| Feature | Primary (N=104) | Min_30 (N=92) | Min_50 (N=79) | Min_100 (N=74) |
|---|---:|---:|---:|---:|
| Height | -0.417 | -0.396 | -0.437 | -0.469 |
| Weight | -0.413 | -0.406 | -0.448 | -0.466 |
| Hand Size | -0.307 | -0.321 | -0.302 | -0.311 |
| Arm Length | -0.344 | -0.342 | -0.359 | -0.356 |
| Wing Span | -0.340 | -0.334 | -0.322 | -0.335 |

All five features remained statistically significant after the experiment-specific FDR correction in all four experiments, under both Pearson and Spearman correlation.

### 5.4 Interpretation

The direction of the associations remained negative across all play-count thresholds, and the Spearman correlation magnitudes were broadly consistent.

This indicates that the five observed negative associations were not solely driven by players with very low NFL play counts in this dataset.

However, this sensitivity analysis does not eliminate all possible exposure-related bias. Players with more plays may still differ systematically from players with fewer plays, and the analysis does not account for all differences in player role, routes, team, or play context.

**Decision:** Retain the full 104-player dataset as the primary analysis. Report the Min_30, Min_50, and Min_100 experiments as robustness checks rather than replacing the primary sample.

## 6. Sensor Tracking Findings

### 6.1 Feature Coverage

A total of 71 sensor measurements were examined across different Combine drills and measurement types.

Measurement groups included:

- Average Speed.
- Best Max Speed.
- Average Acceleration.
- Average Distance.
- Duration.

Sensor availability varied substantially across drills.

Some measurements were available for all 104 players, while Shuttle and Three Cone measurements were available for substantially fewer players.

### 6.2 Correlation Results

Observed correlation ranges:

| Method | Minimum | Maximum |
|---|---:|---:|
| Pearson | -0.342 | +0.239 |
| Spearman | -0.249 | +0.311 |

The strongest observed positive Spearman association was:

`combine_shuttle_best_max_speed_combine`

- Spearman ρ = +0.311
- N = 28

The strongest observed negative Spearman association was:

`combine_speed_out_left_avg_distance_combine`

- Spearman ρ = -0.249
- N = 29

These are exploratory associations and should be interpreted cautiously because of their limited sample sizes.

### 6.3 Sensor FDR Results

| Metric | Pearson | Spearman |
|---|---:|---:|
| Features Tested | 71 | 71 |
| Minimum Adjusted P-value | 0.8671 | 0.9957 |
| Significant Features After FDR | 0 | 0 |

No individual sensor feature remained statistically significant after FDR correction.

### 6.4 Interpretation

The observed sensor-feature associations were generally weak and varied across drills.

The current analysis did not identify statistically significant individual sensor measurements associated with average NFL separation after multiple-testing correction.

This does not prove that sensor characteristics have no relationship with separation. It indicates that the current dataset does not provide sufficient statistical evidence to identify reliable individual associations.

### 6.5 Sensor Correlation Visualizations

The following charts show the ten sensor features with the largest absolute observed correlations for each correlation method.

![Top 10 Sensor Features by Pearson Correlation](outputs/charts/sensor_top10_pearson.png)

![Top 10 Sensor Features by Spearman Correlation](outputs/charts/sensor_top10_spearman.png)

The bar charts retain the sign of each coefficient: bars to the right indicate positive associations, while bars to the left indicate negative associations. They are exploratory summaries of the strongest observed coefficients, not evidence of statistically reliable sensor predictors.

The strongest positive Spearman association was observed for `combine_shuttle_best_max_speed_combine` (ρ = +0.311, N = 28), while the strongest negative Spearman association was observed for `combine_speed_out_left_avg_distance_combine` (ρ = -0.249, N = 29). Neither should be interpreted as statistically significant after global FDR correction.
## 7. Traditional Physical Feature Interrelationships

The five globally significant Traditional Combine measurements were examined using Spearman correlation to understand potential overlap.

### 7.1 Selected Results

| Feature Pair | Spearman ρ |
|---|---:|
| Arm Length vs Wing Span | 0.909 |
| Height vs Wing Span | 0.776 |
| Height vs Weight | 0.767 |
| Height vs Arm Length | 0.724 |
| Weight vs Wing Span | 0.630 |
| Weight vs Arm Length | 0.611 |

### 7.2 Correlation Heatmaps

The Pearson and Spearman heatmaps provide a visual overview of the relationships among the five physical measurements.

![Pearson Correlation Between Physical Combine Features](outputs/charts/physical_combine_pearson_heatmap.png)

The Pearson heatmap summarizes linear relationships. It shows strong positive relationships among several measurements, including Height and Wing Span (r ≈ 0.81) and Arm Length and Wing Span (r ≈ 0.91).

![Spearman Correlation Between Physical Combine Features](outputs/charts/physical_combine_spearman_heatmap.png)

The Spearman heatmap summarizes monotonic relationships. Arm Length and Wing Span have the strongest displayed association (ρ = 0.909), consistent with the selected results above. The heatmaps support the interpretation that these measurements contain overlapping information; they do not establish independent effects on separation.

### 7.3 Interpretation

Several physical measurements were strongly correlated with one another.

In particular, Arm Length and Wing Span showed substantial overlap.

Therefore, the five significant associations should not be interpreted as five independent effects. They may partially reflect overlapping dimensions of the WR physical profile.

No features were removed at this stage because this analysis was exploratory and intended to describe statistical relationships rather than build a multivariable predictive model.

## 8. Multivariable Regression Analysis

### 8.1 Objective

Investigate whether the five Traditional Combine measurements retain individual associations with average NFL separation when considered simultaneously.

### 8.2 Methodology

An Ordinary Least Squares (OLS) multiple linear regression model was fitted using 104 WR players.

**Target Variable:** `avg_separation`

**Predictor Variables:**

- `combine_height`
- `combine_weight`
- `arm_length`
- `wing_span`
- `hand_size`

All 104 observations had complete values for the selected predictors and target.

### 8.3 Overall Model Results

| Metric | Result |
|---|---:|
| Observations | 104 |
| R-squared | 0.190 |
| Adjusted R-squared | 0.148 |
| F-statistic | 4.583 |
| Model F-test p-value | 0.000847 |

The overall regression model was statistically significant at the 0.05 level.

The model explained approximately 19% of the observed variation in average separation.

### 8.4 Individual Predictor Results

| Feature | Coefficient | P-value | Significant |
|---|---:|---:|---|
| Height | -0.0493 | 0.173 | No |
| Weight | -0.0049 | 0.269 | No |
| Arm Length | -0.0349 | 0.658 | No |
| Wing Span | +0.0240 | 0.529 | No |
| Hand Size | -0.1298 | 0.198 | No |

None of the individual predictors showed statistically significant coefficients at the 0.05 significance level.

### 8.5 Interpretation

Although the five measurements showed significant negative associations with average separation in the individual correlation analysis, none retained individual statistical significance in the simultaneous regression model.

This difference may partly reflect overlapping information among correlated physical measurements.

The overall model was statistically significant, but the results do not establish statistically significant independent associations for individual predictors.

The positive Wing Span coefficient in the multivariable model should not be interpreted as evidence of a positive standalone relationship. Its conditional coefficient is estimated while accounting for other correlated measurements.

## 9. Multicollinearity Assessment

### 9.1 Variance Inflation Factor (VIF)

VIF was calculated to assess multicollinearity among the five physical predictors.

| Feature | VIF |
|---|---:|
| Wing Span | 7.468 |
| Arm Length | 6.091 |
| Height | 3.926 |
| Weight | 2.653 |
| Hand Size | 1.487 |

### 9.2 Key Findings

- Wing Span and Arm Length showed elevated VIF values.
- Their elevated VIF values are consistent with their strong Spearman correlation (ρ = 0.909).
- Height showed moderate predictor overlap.
- Hand Size showed the lowest VIF among the five measurements.

### 9.3 Interpretation

Multicollinearity may contribute to increased uncertainty in individual regression coefficients.

Therefore, the individual coefficients should be interpreted cautiously, particularly for Wing Span and Arm Length.

No predictors were removed at this stage.

### 9.4 Analytical Conclusion

The five physical measurements collectively showed a statistically significant association with average separation in the fitted OLS model.

However, the model did not establish statistically significant independent associations for individual measurements.

Further model diagnostics and model comparison are required before drawing stronger conclusions.

**Status: Initial Multivariable Regression and VIF Assessment Completed.**

## 10. Regression Diagnostics

The OLS model was examined using residual plots, a Normal Q-Q plot, a Breusch-Pagan heteroscedasticity test, and an HC3 robust-standard-error comparison. These diagnostics help assess whether conventional OLS inference should be interpreted cautiously.

Observed diagnostic results:

- The Residuals vs Fitted plot did not show a clear systematic curve, although the residual spread should still be interpreted cautiously.
- The Normal Q-Q plot showed departures from the reference line, particularly in the tails.
- Omnibus p-value: approximately 0.000.
- Jarque-Bera p-value: 2.33e-32.
- Breusch-Pagan LM statistic: 1.28557; LM p-value: 0.93641.
- Breusch-Pagan F statistic: 0.24531; F-test p-value: 0.94123.
- Condition Number: approximately 8.7e+03.

### 10.1 Regression Diagnostic Plots

The two-panel figure below contains the Residuals vs Fitted plot and the Normal Q-Q plot.

![OLS Regression Diagnostic Plots](outputs/charts/regression_diagnostics.png)

The Residuals vs Fitted plot does not show a clear systematic curve, although the residual spread should be interpreted cautiously. The Normal Q-Q plot shows departures from the reference line, particularly in the tails, consistent with the normality-test results reported above.

The very small normality-test p-values indicate that the residuals depart from a normal distribution. In contrast, the Breusch-Pagan test did not provide evidence of heteroscedasticity in this sample (both p-values are substantially greater than 0.05).

The elevated Condition Number may reflect predictor scaling and/or multicollinearity. It should not be interpreted as a standalone diagnosis.

### 10.2 HC3 Robust Standard Error Comparison

HC3 heteroscedasticity-robust standard errors were compared with the conventional OLS results.

| Feature | OLS Coefficient | OLS P-value | HC3 Coefficient | HC3 P-value |
|---|---:|---:|---:|---:|
| Height | -0.0493 | 0.17320 | -0.0493 | 0.11347 |
| Weight | -0.0049 | 0.26938 | -0.0049 | 0.18795 |
| Arm Length | -0.0349 | 0.65832 | -0.0349 | 0.70114 |
| Wing Span | +0.0240 | 0.52854 | +0.0240 | 0.58882 |
| Hand Size | -0.1298 | 0.19786 | -0.1298 | 0.19386 |

None of the individual predictors became statistically significant under HC3 robust standard errors. The coefficient estimates remained unchanged, as expected; the standard errors and p-values were adjusted.

### 10.3 Play Count and Residual Magnitude

Because each player's average separation was calculated from a different number of NFL plays, the reliability of the player-level average may vary across players.

The dataset contained 104 players, with the following play-count distribution:

| Metric | Result |
|---|---:|
| Mean | 360.17 |
| Median | 226.50 |
| Standard Deviation | 374.57 |
| Minimum | 6 |
| 25th Percentile | 57.75 |
| 75th Percentile | 530.75 |
| Maximum | 1,469 |

![Distribution of NFL Play Count Across WR Players](outputs/charts/play_count_distribution.png)

The histogram shows a right-skewed distribution: most players are concentrated at lower play counts, while a smaller number of players have substantially higher exposure. The mean (360.17) being greater than the median (226.50) is consistent with this right tail. This unequal exposure is relevant when interpreting the stability of player-level average separation.

A Spearman correlation analysis was performed between play count and absolute regression residuals.

| Metric | Result |
|---|---:|
| Spearman Correlation | -0.357 |
| P-value | 0.000201 |

![Play Count vs Absolute Regression Residuals](outputs/charts/play_count_vs_absolute_residuals.png)

The scatter plot shows a downward LOWESS trend, consistent with the negative Spearman association (ρ = -0.357). Players with more observed plays tended to have smaller absolute residuals in this fitted model. This is an observational association and does not show that increasing play count causes prediction errors to decrease.

The result indicates a statistically significant negative association between play count and absolute residual magnitude.

Players with more observed NFL plays tended to have smaller absolute residuals in this fitted model.

**Interpretation and Caution:**

This finding suggests that the number of plays may be relevant when interpreting player-level average separation and model residuals.

A player's average separation based on a small number of plays may be less stable than an average based on a larger number of plays.

However, this correlation does not establish that increasing play count causes smaller residuals. It may also reflect differences in player characteristics, roles, or other factors.

The sensitivity analysis using minimum play thresholds provides an additional check on whether the main physical-feature associations are heavily influenced by players with limited play exposure.

### 10.4 Interpretation and Status

The residual normality assumption is not well supported by the diagnostic plots and tests. However, the Breusch-Pagan test did not detect statistically significant heteroscedasticity, and the HC3 comparison did not change the conclusion that none of the five individual coefficients was statistically significant.

The overall OLS model remains statistically significant based on its conventional model F-test, but the small sample size, multicollinearity, and non-normal residuals warrant cautious interpretation.

HC3 standard errors address heteroscedasticity concerns; they do not correct non-normality, omitted-variable bias, or multicollinearity.

**Status:** Initial regression diagnostics and HC3 comparison completed. The OLS results should be presented as exploratory and not as evidence of independent causal effects.
## 11. Overall Business Findings

The integrated analysis identified clearer statistical associations among traditional physical measurements than among the examined sensor-derived measurements.

The five robust Traditional Combine associations were:

- Height.
- Weight.
- Hand Size.
- Arm Length.
- Wing Span.

All five were negatively associated with average NFL separation and remained significant after global FDR correction.

The scatter plots visually supported the negative direction of these relationships, while also showing considerable variation between individual players.

In contrast, none of the 71 sensor measurements remained statistically significant after global correction.

The multivariable regression model was statistically significant overall, but none of the five individual physical predictors showed statistically significant coefficients when considered simultaneously.

Elevated VIF values for Wing Span and Arm Length indicate overlapping information among some physical measurements.

The play-count investigation also showed that players with fewer observed plays may have less stable average-separation estimates.

These findings suggest that traditional physical measurements deserve attention in the current exploratory scouting analysis. However, they should not be used independently to rank or reject WR prospects.

## 12. Application Recommendations

The following components are recommended for Insight 1.

### 12.1 Key Statistical Findings

Display:

- Number of players analyzed.
- Number of Traditional Combine features.
- Number of Sensor Tracking features.
- Number of globally significant features in each group.
- Strongest observed associations.

Clearly distinguish group-specific FDR results from global FDR results.

### 12.2 Physical Profile Explorer

Allow users to explore the relationship between selected physical measurements and average separation.

Recommended charts:

- Height vs Average Separation.
- Weight vs Average Separation.
- Arm Length vs Average Separation.
- Wing Span vs Average Separation.
- Hand Size vs Average Separation.

Each chart should display:

- Correlation coefficient.
- Correlation method.
- Sample size.
- Global adjusted p-value.
- Statistical significance status.
- Linear trend line.

The visualizations should communicate that the relationships are observational and do not establish causation.

### 12.3 Player Comparison

Allow scouts to compare WR players using:

- Traditional Combine measurements.
- Average separation.
- Median separation.
- Play count.
- Measurement availability.

The comparison should be descriptive and should not generate an unsupported overall player ranking.

### 12.4 Physical Measurement Relationships

Display a correlation matrix highlighting the overlap between physical measurements, especially Arm Length and Wing Span.

### 12.5 Sensor Tracking Explorer

Allow users to inspect sensor measurements by drill, including:

- Pearson and Spearman coefficients.
- Available sample size.
- FDR-adjusted p-values.

Clearly communicate that no individual sensor feature remained significant after global FDR correction.

### 12.6 Data Reliability

Display measurement availability and the number of NFL plays used to calculate each player's separation summaries.

Users should be able to distinguish missing measurements from actual measured zeros.

### 12.7 Statistical Interpretation and Limitations

Clearly distinguish between:

- Individual correlation findings.
- Global FDR significance.
- Multivariable regression findings.
- Multicollinearity diagnostics.
- Play-count sensitivity analysis.

Do not present the regression coefficients as causal effects or use them as a standalone player-ranking score.

## 13. Analytical Limitations

1. The analysis includes 104 WR players, which limits statistical power and generalizability.
2. Sensor measurement availability varies considerably across drills.
3. Player-level average separation hides play-to-play variation.
4. Average separation may be affected by routes, defensive coverage, quarterback decisions, and other play-context factors.
5. Physical measurements are correlated, so their individual associations should not be interpreted as independent effects.
6. Correlation does not imply causation.
7. The analysis does not establish that any specific Combine measurement causes better or worse NFL separation.
8. The findings should not be interpreted as a standalone player-selection or ranking system.
9. The OLS residuals showed departures from normality, so conventional inferential results should be interpreted cautiously.
10. The multivariable regression results may be sensitive to multicollinearity and the relatively small player sample.
11. The sensitivity analysis applies play-count thresholds but does not remove all possible differences in player exposure or play context.
12. Players have substantially different play counts, which may affect the stability of their player-level average-separation estimates.
13. The play-count and residual-magnitude association is observational and does not establish a causal relationship.

## 14. Source Files and Deliverables

| File | Purpose |
|---|---|
| `outputs/correlation_results_fdr.csv` | Traditional Combine correlation results |
| `outputs/sensor_correlation_results.csv` | Sensor Tracking correlation results |
| `outputs/integrated_corr_df.csv` | Integrated results for 86 features |
| `outputs/global_fdr_summary.csv` | Global FDR summary |
| `outputs/physical_profile_correlations.csv` | Physical feature interrelationships |
| `outputs/sensitivity_correlation_fdr.csv` | Traditional Combine play-count sensitivity analysis |
| `outputs/charts/combine_height_vs_avg_separation.png` | Height vs average separation scatter plot |
| `outputs/charts/combine_weight_vs_avg_separation.png` | Weight vs average separation scatter plot |
| `outputs/charts/arm_length_vs_avg_separation.png` | Arm Length vs average separation scatter plot |
| `outputs/charts/wing_span_vs_avg_separation.png` | Wing Span vs average separation scatter plot |
| `outputs/charts/hand_size_vs_avg_separation.png` | Hand Size vs average separation scatter plot |
| `outputs/charts/physical_combine_pearson_heatmap.png` | Pearson correlation heatmap for physical features |
| `outputs/charts/physical_combine_spearman_heatmap.png` | Spearman correlation heatmap for physical features |
| `outputs/charts/regression_diagnostics.png` | OLS residuals vs fitted and Normal Q-Q plots |
| `outputs/charts/sensor_top10_pearson.png` | Top 10 sensor features by absolute Pearson correlation |
| `outputs/charts/sensor_top10_spearman.png` | Top 10 sensor features by absolute Spearman correlation |
| `outputs/charts/play_count_distribution.png` | Distribution of NFL play counts across WR players |
| `outputs/charts/play_count_vs_absolute_residuals.png` | Play count vs absolute OLS residuals |
| `Data/player_level_data.csv` | Player-level Traditional Combine dataset |
| `player_level_sensor_tracking_insight_1.csv` | Player-level Sensor Tracking dataset |
| `insight_1_correlation_analysis.ipynb` | Full analytical workflow and results |
| `Insight_1_Findings.md` | Statistical and business findings documentation |

## 15. Final Conclusion

The analysis identified five traditional physical measurements that showed statistically significant negative associations with average NFL separation, even after global multiple-testing correction.

The scatter plots supported the negative direction of these relationships, although substantial player-level variation remained.

No individual Combine Sensor Tracking measurement showed statistically significant evidence of an association after global FDR correction.

The five physical measurements collectively produced a statistically significant OLS regression model. However, none showed a statistically significant individual coefficient when considered simultaneously.

Elevated VIF values, particularly for Wing Span and Arm Length, indicate overlapping information among physical measurements and may contribute to uncertainty in their individual regression coefficients.

The play-count analysis also highlighted the importance of considering unequal player exposure when interpreting player-level separation averages.

The findings provide exploratory evidence about relationships between pre-draft physical profiles and observed NFL separation, but they do not establish causal effects or provide a standalone basis for selecting WR prospects.

**Insight 1 Status:** Correlation analysis, group-specific and global FDR correction, play-count sensitivity analysis, physical feature interrelationship analysis, scatter plot analysis, initial multivariable regression, VIF assessment, regression diagnostics, and HC3 robust-standard-error comparison completed.

**Next Step:** Hand off the finalized findings, chart assets, and application-ready statistical outputs to the application team. Present the regression as exploratory and clearly separate correlation findings from multivariable regression findings.