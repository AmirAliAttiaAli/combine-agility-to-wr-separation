import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { cleanPlayPayload, predictBatch } from "../api/client";
import { DEFAULT_ROUTES } from "../constants/football";

export default function BatchPage({ routes, formValues }) {
  const routeList = routes?.length ? routes : DEFAULT_ROUTES;
  const [cushion, setCushion] = useState("6.0");
  const [routeScores, setRouteScores] = useState([]);
  const [loadingRoutes, setLoadingRoutes] = useState(false);
  const [error, setError] = useState("");

  const [rows, setRows] = useState([
    { id: 1, label: "WR A (Complete)", route_ran: "SLANT", cushion: "5.5", forty: "4.44", combine_height: "73.0", pred: null },
    { id: 2, label: "WR B (Context-Only)", route_ran: "GO", cushion: "6.0", forty: "", combine_height: "", pred: null },
    { id: 3, label: "WR C (Partial)", route_ran: "HITCH", cushion: "7.5", forty: "4.38", combine_height: "71.0", pred: null },
  ]);
  const [loadingBatch, setLoadingBatch] = useState(false);

  const scoreAll12Routes = async () => {
    setLoadingRoutes(true);
    setError("");
    try {
      const base = cleanPlayPayload({ ...formValues, cushion });
      const items = routeList.map((r) => ({ ...base, route_ran: r }));
      const res = await predictBatch(items);
      const merged = routeList
        .map((r, i) => ({ route: r, yards: res.predictions[i] }))
        .sort((a, b) => b.yards - a.yards);
      setRouteScores(merged);
    } catch (err) {
      setError(err.message || "Batch request failed.");
    } finally {
      setLoadingRoutes(false);
    }
  };

  const updateRow = (id, key, val) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: val, pred: null } : r)));
  };

  const addRow = () => {
    if (rows.length >= 1000) return;
    const nextId = Math.max(0, ...rows.map((r) => r.id)) + 1;
    setRows((prev) => [
      ...prev,
      { id: nextId, label: `Play ${nextId}`, route_ran: "CROSS", cushion: "5.5", forty: "4.45", combine_height: "72.5", pred: null },
    ]);
  };

  const removeRow = (id) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const scoreBatchTable = async () => {
    setLoadingBatch(true);
    setError("");
    try {
      const items = rows.map(({ route_ran, cushion: c, forty, combine_height }) => ({
        route_ran,
        cushion: c,
        forty,
        combine_height,
      }));
      const res = await predictBatch(items);
      setRows((prev) => prev.map((r, i) => ({ ...r, pred: res.predictions[i] })));
    } catch (err) {
      setError(err.message || "Batch scoring failed.");
    } finally {
      setLoadingBatch(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight">12-Route &amp; Batch Scorer</h1>
        <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          Score up to 1,000 plays in a single <span className="font-mono">POST /predict/batch</span> request
        </p>
      </div>

      {error && (
        <div
          className="p-3 rounded-lg text-xs border"
          style={{ background: "var(--rose-soft)", color: "var(--rose)", borderColor: "var(--rose)" }}
        >
          {error}
        </div>
      )}

      {/* 12-Route Comparison */}
      <div className="card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">Current WR Profile Across All 12 Routes</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Uses the Combine values entered in Play Predictor
            </p>
          </div>
          <div className="flex items-center gap-2.5 text-xs">
            <span style={{ color: "var(--text-muted)" }}>Cushion (yd):</span>
            <input
              type="number"
              min="0"
              max="25"
              step="0.5"
              value={cushion}
              onChange={(e) => setCushion(e.target.value)}
              className="field-input w-20 py-1.5 font-mono text-right"
            />
            <button onClick={scoreAll12Routes} disabled={loadingRoutes} className="btn-primary">
              {loadingRoutes ? "Scoring..." : "Score All 12 Routes"}
            </button>
          </div>
        </div>

        {routeScores.length === 0 ? (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Click <strong>Score All 12 Routes</strong> to call <span className="font-mono">POST /predict/batch</span>.
          </p>
        ) : (
          <div className="space-y-2.5 text-xs">
            {routeScores.map((item) => (
              <div key={item.route} className="flex items-center gap-3">
                <span className="w-16 font-mono" style={{ color: "var(--text-muted)" }}>
                  {item.route}
                </span>
                <div
                  className="flex-1 h-2.5 rounded-full overflow-hidden"
                  style={{ background: "var(--bg-subtle)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (item.yards / 7.0) * 100)}%`,
                      background: "var(--accent)",
                    }}
                  />
                </div>
                <span className="w-16 text-right font-mono font-semibold">
                  {item.yards.toFixed(2)} yd
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Multi-Play Editable Batch Table */}
      <div className="card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Multi-Play Batch Table</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Compare different players or play scenarios side by side
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={addRow} className="btn-outline flex items-center gap-1 text-xs">
              <Plus size={14} /> Add Play
            </button>
            <button onClick={scoreBatchTable} disabled={loadingBatch} className="btn-primary">
              {loadingBatch ? "Running..." : `Run Batch (${rows.length})`}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                <th className="py-2 pr-2 font-medium">Label</th>
                <th className="py-2 pr-2 font-medium">Route</th>
                <th className="py-2 pr-2 font-medium">Cushion (yd)</th>
                <th className="py-2 pr-2 font-medium">40-Yd (s)</th>
                <th className="py-2 pr-2 font-medium">Height (in)</th>
                <th className="py-2 pr-2 text-right font-medium">Predicted (yd)</th>
                <th className="py-2 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      value={row.label}
                      onChange={(e) => updateRow(row.id, "label", e.target.value)}
                      className="field-input py-1.5 text-xs"
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <select
                      value={row.route_ran}
                      onChange={(e) => updateRow(row.id, "route_ran", e.target.value)}
                      className="field-input py-1.5 text-xs"
                    >
                      {routeList.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="25"
                      value={row.cushion}
                      onChange={(e) => updateRow(row.id, "cushion", e.target.value)}
                      className="field-input py-1.5 text-xs font-mono w-20"
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      step="0.01"
                      min="4.0"
                      max="5.5"
                      placeholder="null"
                      value={row.forty}
                      onChange={(e) => updateRow(row.id, "forty", e.target.value)}
                      className="field-input py-1.5 text-xs font-mono w-20"
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      step="0.5"
                      min="60"
                      max="85"
                      placeholder="null"
                      value={row.combine_height}
                      onChange={(e) => updateRow(row.id, "combine_height", e.target.value)}
                      className="field-input py-1.5 text-xs font-mono w-20"
                    />
                  </td>
                  <td className="py-2 pr-2 text-right font-mono font-semibold">
                    {row.pred != null ? `${row.pred.toFixed(4)}` : "--"}
                  </td>
                  <td className="py-2 text-right">
                    <button
                      onClick={() => removeRow(row.id)}
                      className="p-1 cursor-pointer"
                      style={{ color: "var(--text-muted)" }}
                      title="Remove row"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
