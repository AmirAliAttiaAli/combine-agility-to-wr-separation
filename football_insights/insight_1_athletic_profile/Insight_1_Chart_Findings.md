

# Insight 1 — Chart Findings Documentation

**Project:** NFL Big Data Bowl 2027 — Combine to NFL Performance

**Insight:** Athletic Profile vs NFL Separation

**Target Variable:** `avg_separation`

**Player Population:** 104 Wide Receivers

**Purpose:** Document the analytical purpose, visual observations, statistical evidence, interpretation, and business implications of the 12 visualizations developed for Insight 1.

---

# 1. Traditional Combine Scatter Plots

This group examines the relationships between five traditional NFL Combine physical measurements and average NFL separation.

Each scatter plot represents 104 WR players, with one point per player.

The analysis uses both Pearson and Spearman correlation to evaluate linear and monotonic associations.

## 1.1 Combine Height vs Average Separation

**Chart File:** `outputs/charts/combine_height_vs_avg_separation.png`

### Business Question

Is a Wide Receiver's height measured during the NFL Combine associated with the average separation achieved during NFL plays?

### Analytical Purpose

Examine the direction and strength of the relationship between pre-draft Combine Height and subsequent NFL separation performance across the 104 WR players.

### Statistical Results

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Pearson Correlation (r) | -0.390 |
| Spearman Correlation (ρ) | -0.417 |
| Pearson Global FDR | 0.002142 |
| Spearman Global FDR | 0.000564 |
| Statistical Significance | Significant |

Both correlation methods indicate a moderate negative association, and the relationship remains statistically significant after global FDR correction.

### Visual Observations

- The scatter plot displays a downward fitted linear trend.
- Players with higher Combine Height values generally tend to have lower average separation in the observed sample.
- Considerable dispersion remains around the fitted trend line.
- Players with similar heights can achieve noticeably different average separation values.

### Statistical Interpretation

The negative Pearson and Spearman coefficients indicate that greater Combine Height tends to be associated with lower average NFL separation in this dataset.

The similar direction of both coefficients suggests that the observed negative relationship is not limited to a linear association.

However, the correlation does not imply that height directly reduces a WR's ability to create separation.

### Business Implication

Combine Height may provide useful context when examining a WR's physical profile. However, it should not be used as a standalone indicator of separation ability or as a reason to rank or reject a prospect.

### Interpretation Note

The observed relationship is based on 104 WR players and represents an association rather than a causal effect. The analysis does not account for play-context factors such as route types, defensive coverage, or quarterback decisions.

**Key Takeaway:**

Combine Height showed a statistically significant moderate negative association with average NFL separation. However, height alone is not sufficient to explain player-level separation differences and should be considered alongside other physical measurements and football-related performance factors.

---

## 1.2 Combine Weight vs Average Separation

**Chart File:** `outputs/charts/combine_weight_vs_avg_separation.png`

### Business Question

Is a Wide Receiver's weight measured during the NFL Combine associated with the average separation achieved during NFL plays?

### Analytical Purpose

Examine whether pre-draft body weight is associated with subsequent NFL separation performance and determine the direction and strength of this relationship.

### Statistical Results

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Pearson Correlation (r) | -0.387 |
| Spearman Correlation (ρ) | -0.413 |
| Pearson Global FDR | 0.002142 |
| Spearman Global FDR | 0.000564 |
| Statistical Significance | Significant |

Both correlation methods indicate a moderate negative association. The relationship remains statistically significant after global FDR correction.

### Visual Observations

- The scatter plot displays a negative fitted linear trend.
- Higher Combine Weight values generally correspond to lower average separation in the observed sample.
- The points show considerable dispersion around the fitted trend.
- Players with similar body weights can achieve different average separation values.

### Statistical Interpretation

The Pearson coefficient indicates a negative linear association, while the Spearman coefficient supports a negative monotonic relationship.

The consistency between both methods strengthens the evidence that the observed association is negative in this sample.

However, this does not establish that greater body weight directly reduces separation performance.

### Business Implication

Combine Weight can be considered as part of a WR's overall physical profile when examining player characteristics.

It should not be used independently to evaluate separation ability or make player-selection decisions.

### Interpretation Note

The relationship is observational and does not account for factors such as player role, route characteristics, defensive coverage, or other football-related context.

**Key Takeaway:**

Combine Weight showed a statistically significant moderate negative association with average NFL separation. However, body weight alone cannot explain differences in separation performance between WR players.

---

## 1.3 Arm Length vs Average Separation

**Chart File:** `outputs/charts/arm_length_vs_avg_separation.png`

### Business Question

Is a Wide Receiver's Arm Length measured during the NFL Combine associated with the average separation achieved during NFL plays?

### Analytical Purpose

Investigate whether arm length, as a physical measurement, is associated with average NFL separation across the observed WR population.

### Statistical Results

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Pearson Correlation (r) | -0.318 |
| Spearman Correlation (ρ) | -0.344 |
| Pearson Global FDR | 0.021651 |
| Spearman Global FDR | 0.008731 |
| Statistical Significance | Significant |

Both methods indicate a negative association, and the relationship remains statistically significant after global FDR correction.

### Visual Observations

- The scatter plot displays a downward fitted trend.
- Higher arm-length measurements generally tend to be associated with lower average separation.
- The data points are dispersed around the fitted trend.
- Players with comparable arm lengths can achieve noticeably different separation values.

### Statistical Interpretation

The negative Pearson and Spearman coefficients indicate that greater arm length tends to be associated with lower average separation in the observed sample.

The Spearman association is slightly stronger in magnitude than the Pearson association.

This suggests that the negative monotonic relationship is somewhat stronger than the measured linear relationship.

The result should not be interpreted as evidence that longer arms directly reduce a player's separation ability.

### Business Implication

Arm Length may contribute useful descriptive information when examining the physical profile of a WR.

However, its relationship with other physical measurements, particularly Wing Span, should also be considered before interpreting its individual association with separation.

### Interpretation Note

The analysis is observational and does not account for play-context variables or establish an independent effect of arm length on separation.

**Key Takeaway:**

Arm Length showed a statistically significant negative association with average NFL separation. However, its interpretation should consider its strong relationship with other physical measurements, especially Wing Span.

---

## 1.4 Wing Span vs Average Separation

**Chart File:** `outputs/charts/wing_span_vs_avg_separation.png`

### Business Question

Is a Wide Receiver's Wing Span measured during the NFL Combine associated with the average separation achieved during NFL plays?

### Analytical Purpose

Examine the relationship between Wing Span and average NFL separation and evaluate whether this measurement provides useful information about the WR physical profile.

### Statistical Results

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Pearson Correlation (r) | -0.310 |
| Spearman Correlation (ρ) | -0.340 |
| Pearson Global FDR | 0.023004 |
| Spearman Global FDR | 0.008731 |
| Statistical Significance | Significant |

Both correlation methods indicate a negative association, and the relationship remains statistically significant after global FDR correction.

### Visual Observations

- The scatter plot displays a negative fitted trend.
- Players with greater Wing Span values generally tend to have lower average separation.
- There is considerable variation in separation among players with similar Wing Span values.
- The fitted trend does not capture all player-level differences.

### Statistical Interpretation

The negative Pearson and Spearman coefficients indicate that Wing Span is negatively associated with average separation in the observed sample.

The Spearman coefficient is slightly stronger in magnitude than the Pearson coefficient.

The relationship is statistically significant after global multiple-testing correction.

However, this result should be interpreted alongside the strong correlation between Wing Span and Arm Length.

### Business Implication

Wing Span can be included in the descriptive physical profile of WR players.

However, because Wing Span overlaps substantially with Arm Length, it should not automatically be interpreted as providing a completely independent dimension of information.

### Interpretation Note

The relationship does not establish causation and does not account for play-context variables or the interrelationships among all physical measurements.

**Key Takeaway:**

Wing Span showed a statistically significant negative association with average NFL separation. Its interpretation should consider its substantial overlap with Arm Length.

---

## 1.5 Hand Size vs Average Separation

**Chart File:** `outputs/charts/hand_size_vs_avg_separation.png`

### Business Question

Is a Wide Receiver's Hand Size measured during the NFL Combine associated with the average separation achieved during NFL plays?

### Analytical Purpose

Investigate whether Hand Size is associated with average NFL separation and evaluate the direction and strength of this relationship.

### Statistical Results

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Pearson Correlation (r) | -0.324 |
| Spearman Correlation (ρ) | -0.307 |
| Pearson Global FDR | 0.021651 |
| Spearman Global FDR | 0.025748 |
| Statistical Significance | Significant |

Both correlation methods indicate a negative association, and the relationship remains statistically significant after global FDR correction.

### Visual Observations

- The scatter plot displays a downward fitted trend.
- Higher Hand Size values generally tend to be associated with lower average separation in the observed sample.
- Considerable dispersion exists among players with similar Hand Size values.
- The visual pattern is consistent with the negative correlation coefficients.

### Statistical Interpretation

The Pearson and Spearman coefficients both indicate a negative association.

The Pearson coefficient is slightly stronger in magnitude than the Spearman coefficient.

The relationship remains statistically significant after global FDR correction under both methods.

However, the result does not establish that Hand Size directly influences a WR's ability to create separation.

### Business Implication

Hand Size can provide additional descriptive information about a WR's physical profile.

It should not be used as an independent player-selection criterion or as a standalone indicator of separation performance.

### Interpretation Note

The analysis is observational and does not account for play-context factors or establish a causal relationship between Hand Size and NFL separation.

**Key Takeaway:**

Hand Size showed a statistically significant negative association with average NFL separation. Nevertheless, the observed relationship should be interpreted alongside other physical measurements and football-related performance factors.

---

# 2. Physical Feature Interrelationships

This group examines the relationships among the five globally significant Traditional Combine measurements.

The purpose is to understand whether these measurements represent independent physical characteristics or contain overlapping information.

## 2.1 Pearson Correlation Heatmap

**Chart File:** `outputs/charts/physical_combine_pearson_heatmap.png`

### Business Question

How strongly are the five significant Traditional Combine physical measurements linearly related to one another?

### Analytical Purpose

Visualize the linear relationships among Height, Weight, Hand Size, Arm Length, and Wing Span to identify potential overlap between physical measurements.

### Statistical Evidence

Selected Pearson correlations from the heatmap:

| Feature Pair | Pearson r |
|---|---:|
| Height vs Weight | 0.769 |
| Height vs Arm Length | 0.741 |
| Height vs Wing Span | 0.805 |
| Arm Length vs Wing Span | 0.909 |

The heatmap also shows positive relationships between Hand Size and the other physical measurements, although these relationships are generally weaker.

### Visual Observations

- All displayed relationships are positive.
- Arm Length and Wing Span show the strongest displayed relationship.
- Height is also strongly related to Weight and Wing Span.
- Hand Size shows comparatively weaker relationships with the other measurements.

### Statistical Interpretation

The Pearson heatmap indicates substantial linear overlap among several physical measurements.

The strongest relationship is between Arm Length and Wing Span (r = 0.909).

This suggests that players with greater arm length generally tend to have greater wing span in the observed sample.

The relationships among Height, Weight, Arm Length, and Wing Span also indicate that several physical measurements capture overlapping dimensions of the WR physical profile.

### Business Implication

The heatmap is useful when interpreting the five significant physical associations collectively.

It highlights why the measurements should not automatically be treated as five independent indicators of separation performance.

This information is also relevant when developing multivariable models, where correlated predictors may affect coefficient stability and interpretation.

### Interpretation Note

Pearson correlation measures linear association and does not establish causal relationships or prove that one physical measurement determines another.

**Key Takeaway:**

The Pearson heatmap reveals substantial positive linear relationships among several physical measurements, particularly Arm Length and Wing Span. These relationships highlight the importance of considering feature overlap when interpreting individual associations and regression coefficients.

---

## 2.2 Spearman Correlation Heatmap

**Chart File:** `outputs/charts/physical_combine_spearman_heatmap.png`

### Business Question

How strongly are the five significant Traditional Combine physical measurements monotonically related to one another?

### Analytical Purpose

Examine the rank-based relationships among physical measurements and compare their patterns with the Pearson correlation results.

### Statistical Evidence

Selected Spearman correlations:

| Feature Pair | Spearman ρ |
|---|---:|
| Arm Length vs Wing Span | 0.909 |
| Height vs Wing Span | 0.776 |
| Height vs Weight | 0.767 |
| Height vs Arm Length | 0.724 |
| Weight vs Wing Span | 0.630 |
| Weight vs Arm Length | 0.611 |

### Visual Observations

- The heatmap shows positive monotonic relationships among all five physical measurements.
- Arm Length and Wing Span have the strongest displayed association.
- Height is also strongly associated with Wing Span and Arm Length.
- Hand Size shows comparatively weaker relationships with the other measurements.

### Statistical Interpretation

The Spearman heatmap confirms that the physical measurements contain overlapping rank-based information.

The strongest relationship is between Arm Length and Wing Span (ρ = 0.909).

The similarity between the Pearson and Spearman patterns suggests that the overlap is not limited to linear relationships.

These interrelationships help explain why individual physical measurements may not retain statistically significant coefficients when considered simultaneously in the OLS regression model.

### Business Implication

The heatmap provides useful context for understanding the physical characteristics of WR players.

For scouting and application purposes, these measurements should be presented as related dimensions of a physical profile rather than as completely independent indicators.

### Interpretation Note

Spearman correlation measures monotonic association. It does not establish causality or determine whether one physical measurement provides unique predictive information beyond the others.

**Key Takeaway:**

The Spearman heatmap confirms substantial overlap among physical measurements, especially Arm Length and Wing Span. This overlap is an important consideration when interpreting individual feature associations and multivariable regression results.

---

# 3. Sensor Tracking Analysis

This group examines the strongest observed associations among the 71 sensor-derived Combine measurements.

The charts are exploratory visualizations. They do not identify statistically significant sensor predictors after global FDR correction.

## 3.1 Top 10 Sensor Features by Pearson Correlation

**Chart File:** `outputs/charts/sensor_top10_pearson.png`

### Business Question

Which sensor-derived Combine measurements show the strongest observed linear associations with average NFL separation?

### Analytical Purpose

Identify and visualize the ten sensor features with the largest absolute observed Pearson correlation coefficients.

The purpose is to explore potential linear relationships between sensor-derived athletic characteristics and average separation.

### Statistical Evidence

| Metric | Result |
|---|---:|
| Sensor Features Tested | 71 |
| Pearson Correlation Range | -0.342 to +0.239 |
| Minimum Pearson Global FDR | 0.8671 |
| Significant Features After Global FDR | 0 |

The Pearson sensor analysis did not identify any statistically significant individual feature after global FDR correction.

### Visual Observations

- The chart displays both positive and negative Pearson associations.
- Bars extending to the right represent positive correlations.
- Bars extending to the left represent negative correlations.
- The displayed features represent the strongest observed absolute Pearson coefficients, not necessarily statistically reliable relationships.

### Statistical Interpretation

The Pearson results indicate that the observed linear associations between individual sensor measurements and average separation are generally weak.

Although some features show relatively larger coefficients compared with the other sensor measurements, none remained statistically significant after global FDR correction.

The chart should therefore be treated as an exploratory ranking of observed coefficients rather than a ranking of statistically validated sensor predictors.

### Business Implication

The chart can help the application team identify sensor features that may be useful to explore further.

However, none of the displayed features should be presented as a confirmed indicator of WR separation ability.

### Interpretation Note

Sensor measurements have varying availability across Combine drills. Their sample sizes differ, and some relationships are based on substantially fewer than 104 players.

**Key Takeaway:**

The Pearson sensor analysis identified variation in observed linear associations, but none of the 71 sensor features remained statistically significant after global FDR correction. The chart is exploratory and should not be used to claim that any individual sensor measurement reliably explains average separation.

---

## 3.2 Top 10 Sensor Features by Spearman Correlation

**Chart File:** `outputs/charts/sensor_top10_spearman.png`

### Business Question

Which sensor-derived Combine measurements show the strongest observed monotonic associations with average NFL separation?

### Analytical Purpose

Identify and visualize the ten sensor features with the largest absolute observed Spearman correlation coefficients.

This analysis helps investigate potential monotonic relationships that may not be adequately represented by a linear correlation measure.

### Statistical Evidence

| Metric | Result |
|---|---:|
| Sensor Features Tested | 71 |
| Spearman Correlation Range | -0.249 to +0.311 |
| Minimum Spearman Global FDR | 0.9957 |
| Significant Features After Global FDR | 0 |

Strongest observed positive association:

`combine_shuttle_best_max_speed_combine`

- Spearman ρ = +0.311
- N = 28

Strongest observed negative association:

`combine_speed_out_left_avg_distance_combine`

- Spearman ρ = -0.249
- N = 29

### Visual Observations

- The chart contains both positive and negative monotonic associations.
- The strongest positive observed association belongs to Shuttle Best Max Speed.
- The strongest negative observed association belongs to Speed Out Left Average Distance.
- The displayed coefficients are relatively modest in magnitude.
- Some of the strongest observed relationships are based on limited sample sizes.

### Statistical Interpretation

The strongest positive Spearman coefficient indicates that higher Shuttle Best Max Speed values tended to be associated with higher average separation in the observed subset.

The strongest negative coefficient indicates that higher Speed Out Left Average Distance values tended to be associated with lower average separation in the corresponding subset.

However, neither feature remained statistically significant after global FDR correction.

These results should therefore be treated as exploratory associations rather than statistically validated relationships.

### Business Implication

The chart may help identify sensor measurements for further investigation, particularly when developing more detailed athletic-profile analysis.

However, the current evidence does not justify using any of these sensor features independently for WR scouting decisions.

### Interpretation Note

Sensor feature availability varies across Combine drills. The strongest observed relationships may be based on relatively small player subsets, which limits the strength of conclusions that can be drawn.

**Key Takeaway:**

The Spearman analysis identified modest positive and negative associations among selected sensor features. However, none remained statistically significant after global FDR correction, so the results should be interpreted as exploratory rather than confirmed sensor-based indicators of separation.

---

# 4. Regression and Data Reliability Analysis

This group examines the behavior of the multivariable OLS model and the reliability of player-level average separation estimates.

## 4.1 OLS Regression Diagnostic Plots

**Chart File:** `outputs/charts/regression_diagnostics.png`

### Business Question

Do the OLS model residuals show patterns that may indicate problems with the model assumptions?

### Analytical Purpose

Evaluate the behavior of the OLS regression residuals using:

1. Residuals vs Fitted Values.
2. Normal Q-Q Plot.

These visualizations support the statistical diagnostic tests and help identify potential departures from model assumptions.

### Statistical Evidence

| Diagnostic | Result |
|---|---:|
| Observations | 104 |
| R-squared | 0.190 |
| Adjusted R-squared | 0.148 |
| Omnibus p-value | Approximately 0.000 |
| Jarque-Bera p-value | 2.33e-32 |
| Breusch-Pagan LM p-value | 0.93641 |
| Breusch-Pagan F-test p-value | 0.94123 |
| Condition Number | Approximately 8.7e+03 |

### Visual Observations

**Residuals vs Fitted Plot:**

- The residuals are distributed around the zero reference line.
- No clear systematic curved pattern is visible.
- Some observations show relatively large residual magnitudes.
- The residual spread should still be interpreted cautiously.

**Normal Q-Q Plot:**

- The points depart from the reference line, particularly in the tails.
- The deviations suggest that the residual distribution is not well approximated by a normal distribution.

### Statistical Interpretation

The diagnostic plots are consistent with the normality-test results.

The very small Omnibus and Jarque-Bera p-values indicate statistically significant departures from residual normality.

In contrast, the Breusch-Pagan test did not provide evidence of heteroscedasticity because both reported p-values were substantially greater than 0.05.

The elevated Condition Number may reflect predictor scaling and/or multicollinearity. It should not be interpreted as a standalone diagnosis.

### Business Implication

The OLS model provides useful exploratory information about the combined relationship between physical measurements and average separation.

However, its statistical inference should be presented cautiously because of residual non-normality, predictor overlap, and the relatively small sample.

The regression should not be presented as a fully validated standalone player-prediction or ranking system.

### Interpretation Note

HC3 robust standard errors were also evaluated separately. They did not change the conclusion that none of the five individual predictors had a statistically significant coefficient.

HC3 robust standard errors do not correct residual non-normality, omitted-variable bias, or multicollinearity.

**Key Takeaway:**

The regression diagnostics indicate departures from residual normality but no detected heteroscedasticity. The OLS model remains useful as an exploratory analysis, although its individual coefficients and inferential results require cautious interpretation.

---

## 4.2 Distribution of NFL Play Count Across WR Players

**Chart File:** `outputs/charts/play_count_distribution.png`

### Business Question

How is NFL play exposure distributed across the 104 WR players included in the player-level analysis?

### Analytical Purpose

Examine the distribution of the number of NFL plays associated with each player to understand differences in player exposure and the potential stability of player-level average separation estimates.

### Statistical Evidence

| Metric | Result |
|---|---:|
| Number of Players | 104 |
| Mean Play Count | 360.17 |
| Median Play Count | 226.50 |
| Standard Deviation | 374.57 |
| Minimum | 6 |
| 25th Percentile | 57.75 |
| 75th Percentile | 530.75 |
| Maximum | 1,469 |

### Visual Observations

- The histogram shows a positively skewed, right-tailed distribution.
- Most players are concentrated in the lower play-count ranges.
- A smaller group of players has substantially higher play counts.
- The mean is noticeably greater than the median.
- The distribution indicates considerable variation in player exposure.

### Statistical Interpretation

The mean play count (360.17) is greater than the median (226.50), which is consistent with a right-skewed distribution.

A relatively small number of players with high play counts contribute to the upper tail and increase the mean.

The large difference between the minimum and maximum values also indicates that players contributed substantially different numbers of NFL plays to the analysis.

### Business Implication

Play count should be displayed alongside player-level separation statistics in the application.

This allows users to understand the amount of observed NFL exposure underlying each player's average separation.

It also provides useful context when comparing players whose average separation values are calculated from substantially different numbers of plays.

### Interpretation Note

A higher play count does not automatically indicate better performance. It indicates greater observed exposure in the dataset.

Averages based on fewer observations may be less stable, but the chart alone does not quantify the uncertainty of each player's average separation.

**Key Takeaway:**

NFL play exposure varies substantially across WR players and follows a right-skewed distribution. Play count is therefore an important data-reliability context variable when interpreting player-level average separation.

---

## 4.3 Play Count vs Absolute Regression Residuals

**Chart File:** `outputs/charts/play_count_vs_absolute_residuals.png`

### Business Question

Is the number of NFL plays observed for a WR associated with the magnitude of the OLS model's prediction error for that player?

### Analytical Purpose

Investigate whether players with different levels of NFL play exposure tend to have different absolute regression residual magnitudes.

This analysis provides additional context for understanding the stability of player-level average separation and the behavior of the fitted OLS model.

### Statistical Evidence

| Metric | Result |
|---|---:|
| Players (N) | 104 |
| Spearman Correlation (ρ) | -0.357 |
| P-value in Latest Chart Execution | 0.000201 |
| Association Direction | Negative |
| Statistical Significance | Significant at 0.05 |

### Visual Observations

- Each point represents one WR player.
- The horizontal axis represents the player's NFL play count.
- The vertical axis represents the absolute OLS residual.
- The LOWESS smoothing line shows a downward overall trend.
- Players with relatively low play counts show greater dispersion in absolute residual values.
- Players with higher play counts are generally concentrated at lower absolute residual values, although individual variation remains.

### Statistical Interpretation

The Spearman coefficient of -0.357 indicates a negative monotonic association between play count and absolute residual magnitude.

In this sample, players with more observed NFL plays tended to have smaller absolute residuals in the fitted OLS model.

The reported p-value in the latest chart execution is below 0.05, providing statistical evidence of an association in the observed sample.

The LOWESS line visually supports the negative overall trend, but it does not establish a causal relationship.

### Business Implication

Play count may be useful when interpreting the reliability of player-level average separation and the residual behavior of the OLS model.

The application should display play count as contextual information rather than treating it as a direct measure of WR performance.

Players with low play exposure should not automatically be classified as poor performers simply because their average separation or model residual differs from that of more frequently observed players.

### Interpretation Note

This analysis is observational and does not establish that increasing a player's number of NFL plays causes the model's prediction error to decrease.

The relationship may also reflect differences in player roles, performance characteristics, or other factors not included in the model.

**Key Takeaway:**

A statistically significant negative association was observed between NFL play count and absolute OLS residual magnitude. Players with more observed plays tended to have smaller absolute residuals, highlighting the importance of considering player exposure when interpreting player-level model results.

---

# 5. Overall Visualization Findings

The 12 visualizations provide complementary evidence about the relationships between traditional Combine measurements, sensor-derived athletic characteristics, and average NFL separation.

### 5.1 Traditional Combine Measurements

The five scatter plots show negative associations between the five globally significant physical measurements and average NFL separation.

All five relationships remained statistically significant after global FDR correction under both Pearson and Spearman correlation.

However, the scatter plots also show substantial player-level variation, indicating that these measurements alone do not explain all differences in separation.

### 5.2 Physical Feature Interrelationships

The Pearson and Spearman heatmaps show substantial overlap among physical measurements.

Arm Length and Wing Span have the strongest displayed relationship, with Spearman ρ = 0.909.

This overlap is important when interpreting individual physical associations and multivariable regression coefficients.

### 5.3 Sensor Tracking Measurements

The sensor charts summarize the strongest observed Pearson and Spearman coefficients among 71 sensor-derived measurements.

Despite some positive and negative observed associations, no individual sensor feature remained statistically significant after global FDR correction.

The charts should therefore be treated as exploratory summaries.

### 5.4 Regression Diagnostics and Data Reliability

The regression diagnostic plots show departures from residual normality, while the Breusch-Pagan test did not detect statistically significant heteroscedasticity.

The play-count distribution demonstrates unequal player exposure, and the play-count versus absolute residual analysis shows a negative association between exposure and residual magnitude.

Together, these visualizations highlight the importance of interpreting player-level statistics in the context of data availability and model diagnostics.

---

# 6. Documentation and Interpretation Guidelines

The following guidelines should be maintained when integrating these visualizations into the application.

1. Correlation coefficients should be presented with their corresponding correlation method.
2. Global FDR-adjusted p-values should be distinguished from raw p-values and group-specific FDR values.
3. Sensor features shown in Top 10 charts should not be labeled as statistically significant predictors.
4. Player-level average separation should be displayed with play count where possible.
5. Physical measurements should not be interpreted as independent effects when substantial interrelationships exist.
6. Regression results should be presented as exploratory statistical findings rather than causal effects.
7. Missing sensor measurements should remain distinguishable from actual measured zeros.
8. The application should avoid unsupported player rankings based only on the observed correlations.

**Final Documentation Status:** All 12 visualizations have corresponding analytical descriptions, statistical interpretations, and business implications.

