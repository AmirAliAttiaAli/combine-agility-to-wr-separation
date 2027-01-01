export default function ModelCardPage({ metadata, apiError }) {
  const m = metadata?.winning_model_test_metrics;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Model Card &amp; Metadata</h1>
        <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          Live model info and locked test metrics from <span className="font-mono">GET /metadata</span>
        </p>
      </div>

      {apiError && !metadata && (
        <div
          className="card p-4 text-xs"
          style={{ borderColor: "var(--amber)", color: "var(--amber)" }}
        >
          Backend API is offline ({apiError}). Start FastAPI on port 8000 to load live metadata.
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {[
          { label: "Test RMSE", val: m ? `${m.RMSE.toFixed(4)} yd` : "1.9231 yd" },
          { label: "Test MAE / MedAE", val: m ? `${m.MAE.toFixed(3)} / ${m.MedAE.toFixed(3)}` : "1.471 / 1.217" },
          { label: "Test R²", val: m ? m.R2.toFixed(4) : "0.2016" },
          { label: "Player r / rho", val: m ? `${m.Player_r.toFixed(3)} / ${m.Player_rho.toFixed(3)}` : "0.792 / 0.791" },
        ].map((item) => (
          <div key={item.label} className="card p-4">
            <div className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>
              {item.label}
            </div>
            <div className="text-lg font-bold font-mono tabular-nums mt-1">{item.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Config */}
        <div className="card p-5 space-y-2 text-xs">
          <h2 className="text-sm font-semibold mb-2">Winning Model Configuration</h2>
          {[
            ["Model", metadata?.winning_model || "XGBoost (log1p Duan)"],
            ["Track", metadata?.winning_track || "trad_plus_context"],
            ["Target", metadata?.target || "separation_at_pass_forward"],
            ["Fit Data", metadata?.fit_data || "train+val (88 WRs, 31,946 rows)"],
            ["Selection Rule", metadata?.selection_criterion || "Lowest Train 5-fold GroupKFold OOF RMSE"],
            ["Normal / Outlier MAE", m ? `${m.MAE_norm} / ${m.MAE_out} yd` : "1.3831 / 5.6326 yd"],
          ].map(([k, v], idx, arr) => (
            <div
              key={k}
              className={`flex justify-between gap-4 py-1.5 ${idx < arr.length - 1 ? "border-b" : ""}`}
              style={{ borderColor: "var(--border)" }}
            >
              <span style={{ color: "var(--text-muted)" }}>{k}</span>
              <span className="font-mono text-right">{v}</span>
            </div>
          ))}
        </div>

        {/* Caveats */}
        <div className="card p-5 space-y-2.5 text-xs">
          <h2 className="text-sm font-semibold mb-1">Domain Caveats &amp; Notes</h2>
          <ul className="space-y-2 list-disc pl-4" style={{ color: "var(--text-muted)" }}>
            {(
              metadata?.caveats || [
                "route_ran is post-snap/route-level; confirm prediction timestamp before production use.",
                "cushion timestamp relative to prediction time requires confirmation.",
                "119 raw WR Combine records vs 104 final WRs reconciliation remains open.",
                "Play context drives play-level R²; Combine traits improve unseen WR ranking.",
              ]
            ).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Input Columns */}
      {metadata?.input_cols && (
        <div className="card p-5 space-y-3">
          <h2 className="text-sm font-semibold">
            Model Input Columns ({metadata.input_cols.length})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {metadata.input_cols.map((col) => (
              <span
                key={col}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md border"
                style={{
                  background: "var(--bg-page)",
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
