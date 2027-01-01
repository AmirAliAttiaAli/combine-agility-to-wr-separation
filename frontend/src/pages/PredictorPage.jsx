import { useState } from "react";
import { cleanPlayPayload, predictBatch, predictSingle } from "../api/client";
import {
  ALL_COMBINE_KEYS,
  BODY_FIELDS,
  DEFAULT_ROUTES,
  DRILL_FIELDS,
  NGS_FIELDS,
  SAMPLE_PRESETS,
} from "../constants/football";

export default function PredictorPage({
  routes,
  formValues,
  setFormValues,
  cushionUnknown,
  setCushionUnknown,
  onNavigate,
}) {
  const routeList = routes?.length ? routes : DEFAULT_ROUTES;
  const [combineOpen, setCombineOpen] = useState(true);
  const [showJson, setShowJson] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [quickRoutes, setQuickRoutes] = useState([]);

  const buildCurrentPayload = () => {
    const raw = { ...formValues };
    if (cushionUnknown) delete raw.cushion;
    return cleanPlayPayload(raw);
  };

  const filledCombineCount = ALL_COMBINE_KEYS.filter(
    (k) => formValues[k] !== "" && formValues[k] !== undefined && formValues[k] !== null
  ).length;

  const handleFieldChange = (key, val) => {
    setFormValues((prev) => ({ ...prev, [key]: val }));
  };

  const applyPreset = (presetKey) => {
    const preset = SAMPLE_PRESETS[presetKey];
    const next = { route_ran: preset.values.route_ran || "SLANT", cushion: preset.values.cushion ?? 5.5 };
    for (const k of ALL_COMBINE_KEYS) {
      next[k] = preset.values[k] !== undefined ? String(preset.values[k]) : "";
    }
    setCushionUnknown(false);
    setFormValues(next);
    setError("");
  };

  const handleReset = () => {
    const next = { route_ran: "GO", cushion: "6.0" };
    for (const k of ALL_COMBINE_KEYS) next[k] = "";
    setCushionUnknown(false);
    setFormValues(next);
    setResult(null);
    setQuickRoutes([]);
    setError("");
  };

  const handlePredict = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = buildCurrentPayload();
      const res = await predictSingle(payload);
      setResult(res);

      // Also score 6 key routes in one batch call for side comparison
      const keyRoutes = ["SCREEN", "FLAT", "CROSS", "HITCH", "SLANT", "GO"];
      const batchRes = await predictBatch(
        keyRoutes.map((r) => ({ ...payload, route_ran: r }))
      );
      setQuickRoutes(
        keyRoutes.map((r, i) => ({
          route: r,
          yards: batchRes.predictions[i],
        }))
      );
    } catch (err) {
      setError(err.message || "Failed to reach backend API.");
    } finally {
      setLoading(false);
    }
  };

  const predYards = result?.predicted_separation_yards;
  const windowLabel =
    predYards == null
      ? "Ready"
      : predYards < 1.8
        ? "Tight Coverage"
        : predYards < 3.0
          ? "Average Window"
          : predYards < 4.5
            ? "Open Window"
            : "Wide Open";

  return (
    <div className="space-y-5">
      {/* Header + Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Play Separation Predictor</h1>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Single-play inference via <span className="font-mono">POST /predict</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(SAMPLE_PRESETS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className="btn-outline text-xs"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="text-xs px-2 py-1 cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            Reset
          </button>
        </div>
      </div>

      <form onSubmit={handlePredict} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Inputs */}
        <div className="lg:col-span-7 space-y-4">
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-semibold">Primary Play Context</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  Route Ran
                </label>
                <select
                  value={formValues.route_ran || "SLANT"}
                  onChange={(e) => handleFieldChange("route_ran", e.target.value)}
                  className="field-input"
                >
                  {routeList.map((r) => (
                    <option key={r} value={r}>
                      {r}
                      {r === "WHEEL" || r === "ANGLE" ? " (rare)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                    Defender Cushion (yd)
                  </label>
                  <label
                    className="flex items-center gap-1.5 text-xs cursor-pointer"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <input
                      type="checkbox"
                      checked={cushionUnknown}
                      onChange={(e) => setCushionUnknown(e.target.checked)}
                      className="accent-[#0d9488]"
                    />
                    Unknown
                  </label>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="0.5"
                    disabled={cushionUnknown}
                    value={Math.min(15, Number(formValues.cushion) || 0)}
                    onChange={(e) => handleFieldChange("cushion", e.target.value)}
                    className="flex-1 accent-[#0d9488]"
                  />
                  <input
                    type="number"
                    min="0"
                    max="25"
                    step="0.1"
                    disabled={cushionUnknown}
                    value={formValues.cushion ?? ""}
                    onChange={(e) => handleFieldChange("cushion", e.target.value)}
                    className="field-input w-20 text-right font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Optional Combine & NGS */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Optional Combine &amp; NGS Profile</h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  Leave blank if unavailable — missing flags are auto-derived by FastAPI
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCombineOpen((v) => !v)}
                className="text-xs font-medium cursor-pointer"
                style={{ color: "var(--accent-text)" }}
              >
                {combineOpen ? "Collapse" : "Expand"}
              </button>
            </div>

            {combineOpen && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {BODY_FIELDS.map((f) => (
                    <div key={f.key}>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        placeholder={f.placeholder}
                        value={formValues[f.key] ?? ""}
                        onChange={(e) => handleFieldChange(f.key, e.target.value)}
                        className="field-input font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {DRILL_FIELDS.map((f) => (
                    <div key={f.key}>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        placeholder={f.placeholder}
                        value={formValues[f.key] ?? ""}
                        onChange={(e) => handleFieldChange(f.key, e.target.value)}
                        className="field-input font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {NGS_FIELDS.map((f) => (
                    <div key={f.key}>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        placeholder={f.placeholder}
                        value={formValues[f.key] ?? ""}
                        onChange={(e) => handleFieldChange(f.key, e.target.value)}
                        className="field-input font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div
                className="p-3 rounded-lg text-xs border"
                style={{
                  background: "var(--rose-soft)",
                  color: "var(--rose)",
                  borderColor: "var(--rose)",
                }}
              >
                {error}
              </div>
            )}

            <div className="pt-1 flex items-center gap-3">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? "Predicting..." : "Predict Separation"}
              </button>
              <button
                type="button"
                onClick={() => setShowJson((v) => !v)}
                className="text-xs cursor-pointer"
                style={{ color: "var(--text-muted)" }}
              >
                {showJson ? "Hide JSON" : "Show JSON"}
              </button>
            </div>

            {showJson && (
              <pre
                className="text-[11px] font-mono p-3 rounded-lg overflow-x-auto border"
                style={{ background: "var(--bg-page)", borderColor: "var(--border)" }}
              >
                {JSON.stringify(buildCurrentPayload(), null, 2)}
              </pre>
            )}
          </div>
        </div>

        {/* Right: Prediction Result */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: "var(--text-muted)" }}>Predicted Separation</span>
              <span
                className="px-2.5 py-0.5 rounded-full font-medium"
                style={{ background: "var(--accent-soft)", color: "var(--accent-text)" }}
              >
                {windowLabel}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold tabular-nums">
                {predYards != null ? predYards.toFixed(2) : "--"}
              </span>
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                yards
              </span>
            </div>

            <div className="space-y-1.5">
              <div
                className="relative h-3 rounded-md overflow-hidden border"
                style={{ background: "var(--bg-subtle)", borderColor: "var(--border)" }}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: predYards != null ? `${Math.min(100, (predYards / 7.0) * 100)}%` : "0%",
                    background: "var(--accent)",
                  }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
                <span>0 yd</span>
                <span>2 yd</span>
                <span>4 yd</span>
                <span>6+ yd</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t text-xs" style={{ borderColor: "var(--border)" }}>
              <div className="p-2.5 rounded-lg" style={{ background: "var(--bg-subtle)" }}>
                <div style={{ color: "var(--text-muted)" }}>Route</div>
                <div className="font-semibold mt-0.5">{formValues.route_ran || "SLANT"}</div>
              </div>
              <div className="p-2.5 rounded-lg" style={{ background: "var(--bg-subtle)" }}>
                <div style={{ color: "var(--text-muted)" }}>Cushion</div>
                <div className="font-semibold font-mono mt-0.5">
                  {cushionUnknown || !formValues.cushion ? "Unknown" : `${formValues.cushion} yd`}
                </div>
              </div>
              <div className="p-2.5 rounded-lg" style={{ background: "var(--bg-subtle)" }}>
                <div style={{ color: "var(--text-muted)" }}>Active Track</div>
                <div className="font-mono mt-0.5">
                  {result?.winning_track || "trad_plus_context"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg" style={{ background: "var(--bg-subtle)" }}>
                <div style={{ color: "var(--text-muted)" }}>Combine Filled</div>
                <div className="font-mono mt-0.5">{filledCombineCount} / 15</div>
              </div>
            </div>
          </div>

          {/* Quick Route Comparison from Batch */}
          <div className="card p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">Same Profile Across Key Routes</span>
              <button
                type="button"
                onClick={() => onNavigate("batch")}
                className="font-medium cursor-pointer"
                style={{ color: "var(--accent-text)" }}
              >
                All 12 →
              </button>
            </div>
            {quickRoutes.length === 0 ? (
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Click <strong>Predict Separation</strong> to score this profile and compare across key routes.
              </p>
            ) : (
              <div className="space-y-2.5 text-xs">
                {quickRoutes.map((item) => {
                  const active = item.route === formValues.route_ran;
                  return (
                    <div key={item.route} className="flex items-center gap-2.5">
                      <span
                        className="w-14 font-mono"
                        style={{
                          color: active ? "var(--text-main)" : "var(--text-muted)",
                          fontWeight: active ? 600 : 400,
                        }}
                      >
                        {item.route}
                      </span>
                      <div
                        className="flex-1 h-2 rounded-full overflow-hidden"
                        style={{ background: "var(--bg-subtle)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, (item.yards / 7.0) * 100)}%`,
                            background: active ? "var(--accent)" : "var(--blue)",
                          }}
                        />
                      </div>
                      <span className="w-12 text-right font-mono">{item.yards.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
