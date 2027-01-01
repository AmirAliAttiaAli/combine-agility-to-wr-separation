import { ROUTE_REFERENCE_STATS } from "../constants/football";

export default function OverviewPage({
  metadata,
  health,
  apiError,
  insightStatus,
  searchQuery,
  onNavigate,
}) {
  const m = metadata?.winning_model_test_metrics;
  const rmse = m?.RMSE ?? 1.9231;
  const r2 = m?.R2 ?? 0.2016;
  const playerR = m?.Player_r ?? 0.7917;
  const playerRho = m?.Player_rho ?? 0.7912;
  const totalPlays = metadata
    ? (metadata.train_rows || 0) + (metadata.val_rows || 0) + (metadata.test_rows || 0)
    : 37458;

  const filteredRoutes = ROUTE_REFERENCE_STATS.filter((r) =>
    r.route.toLowerCase().includes(searchQuery.trim().toLowerCase())
  ).slice(0, 6);

  const apiReady = Boolean(health?.model_loaded) && !apiError;

  const endpoints = [
    { path: "GET /health", ok: apiReady, label: apiReady ? "Ready" : "Offline" },
    { path: "GET /metadata", ok: Boolean(metadata), label: metadata ? "Ready" : "Offline" },
    { path: "POST /predict", ok: apiReady, label: apiReady ? "Active" : "Offline" },
    { path: "POST /predict/batch", ok: apiReady, label: apiReady ? "1-1,000" : "Offline" },
    {
      path: "GET /insights/routes",
      ok: insightStatus.routes === "ready",
      label: insightStatus.routes === "ready" ? "Ready" : "503 Pending",
    },
    {
      path: "GET /insights/athletic",
      ok: insightStatus.athletic === "ready",
      label: insightStatus.athletic === "ready" ? "Ready" : "503 Pending",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            WR Separation Overview
          </h1>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Combine agility, defender cushion &amp; route-level separation across 104 WRs
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button onClick={() => onNavigate("model")} className="btn-outline">
            Model Report
          </button>
          <button onClick={() => onNavigate("predictor")} className="btn-primary">
            + Predict Play
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Test RMSE
            </span>
            <span
              className="text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: "var(--accent-soft)", color: "var(--accent-text)" }}
            >
              -14.9% vs Dummy
            </span>
          </div>
          <div className="text-2xl font-bold tabular-nums">
            {rmse.toFixed(4)}{" "}
            <span className="text-xs font-normal" style={{ color: "var(--text-muted)" }}>
              yd
            </span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--bg-subtle)" }}>
            <div className="h-full rounded-full" style={{ width: "82%", background: "var(--accent)" }} />
          </div>
        </div>

        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Test R²
            </span>
            <span
              className="text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: "var(--blue-soft)", color: "var(--blue)" }}
            >
              {(metadata?.test_rows ?? 5512).toLocaleString()} plays
            </span>
          </div>
          <div className="text-2xl font-bold tabular-nums">{r2.toFixed(4)}</div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--bg-subtle)" }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${Math.min(100, Math.max(10, r2 * 100))}%`, background: "var(--blue)" }}
            />
          </div>
        </div>

        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Player Ranking (r)
            </span>
            <span
              className="text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: "var(--accent-soft)", color: "var(--accent-text)" }}
            >
              ρ = {playerRho.toFixed(3)}
            </span>
          </div>
          <div className="text-2xl font-bold tabular-nums">{playerR.toFixed(4)}</div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--bg-subtle)" }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${Math.round(playerR * 100)}%`, background: "var(--accent)" }}
            />
          </div>
        </div>

        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
              Dataset Scope
            </span>
            <span
              className="text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
            >
              2023-2025
            </span>
          </div>
          <div className="text-2xl font-bold tabular-nums">
            {totalPlays.toLocaleString()}{" "}
            <span className="text-xs font-normal" style={{ color: "var(--text-muted)" }}>
              plays
            </span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--bg-subtle)" }}>
            <div className="h-full rounded-full" style={{ width: "88%", background: "var(--amber)" }} />
          </div>
        </div>
      </div>

      {/* 3-Column Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Route Depth Donut */}
        <div className="card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold">Route Depth Distribution</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Share of {totalPlays.toLocaleString()} WR plays
            </p>
          </div>
          <div className="my-4 flex justify-center">
            <svg viewBox="0 0 180 180" className="w-40 h-40">
              <circle
                r="62"
                cx="90"
                cy="90"
                fill="transparent"
                stroke="var(--accent)"
                strokeWidth="22"
                strokeDasharray="218.2 389.6"
                transform="rotate(-90 90 90)"
              />
              <circle
                r="62"
                cx="90"
                cy="90"
                fill="transparent"
                stroke="var(--blue)"
                strokeWidth="22"
                strokeDasharray="148.0 389.6"
                strokeDashoffset="-218.2"
                transform="rotate(-90 90 90)"
              />
              <circle
                r="62"
                cx="90"
                cy="90"
                fill="transparent"
                stroke="var(--amber)"
                strokeWidth="22"
                strokeDasharray="23.4 389.6"
                strokeDashoffset="-366.2"
                transform="rotate(-90 90 90)"
              />
              <text x="90" y="86" textAnchor="middle" fill="var(--text-main)" fontSize="18" fontWeight="700">
                37.5k
              </text>
              <text x="90" y="103" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Total Plays
              </text>
            </svg>
          </div>
          <div className="flex items-center justify-center gap-4 text-[11px]" style={{ color: "var(--text-muted)" }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
              Mid 56%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--blue)" }} />
              Deep 38%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--amber)" }} />
              Quick 6%
            </span>
          </div>
        </div>

        {/* Separation by Route Bars */}
        <div className="card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold">Mean Separation by Route</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Yards at pass forward across 12 routes
            </p>
          </div>
          <div
            className="my-4 h-36 flex items-end justify-between gap-1.5 px-1 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            {ROUTE_REFERENCE_STATS.map((r, idx) => {
              const h = Math.max(16, Math.round((r.mean / 6.8) * 100));
              const col = idx === 0 ? "var(--accent)" : r.rare ? "var(--amber)" : "var(--blue)";
              return (
                <div
                  key={r.route}
                  className="flex-1 flex flex-col items-center gap-1.5"
                  title={`${r.route}: ${r.mean} yd (${r.n} plays)`}
                >
                  <div
                    className="w-2.5 sm:w-3 rounded-t-md transition-all"
                    style={{ height: `${h}%`, background: col, opacity: idx === 0 ? 1 : 0.78 }}
                  />
                  <span className="text-[9px] font-mono pb-1" style={{ color: "var(--text-muted)" }}>
                    {r.route.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
            <div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>Max (SCREEN)</div>
              <div className="font-semibold font-mono mt-0.5" style={{ color: "var(--accent-text)" }}>6.52 yd</div>
            </div>
            <div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>Mean</div>
              <div className="font-semibold font-mono mt-0.5">3.07 yd</div>
            </div>
            <div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>Min (GO)</div>
              <div className="font-semibold font-mono mt-0.5" style={{ color: "var(--rose)" }}>2.55 yd</div>
            </div>
          </div>
        </div>

        {/* Cushion Impact Curve */}
        <div className="card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold">Cushion Impact</h2>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold tabular-nums">+0.32</span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Pearson correlation</span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Expected separation rises with snap cushion
            </p>
          </div>
          <div className="mt-4">
            <svg viewBox="0 0 280 112" className="w-full h-28 overflow-visible">
              <defs>
                <linearGradient id="tealAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="30" x2="280" y2="30" stroke="var(--border)" strokeDasharray="3 3" />
              <line x1="0" y1="65" x2="280" y2="65" stroke="var(--border)" strokeDasharray="3 3" />
              <line x1="0" y1="100" x2="280" y2="100" stroke="var(--border)" />
              <path
                d="M 0 92 L 35 84 L 70 77 L 105 68 L 140 59 L 175 49 L 210 38 L 245 27 L 280 18 L 280 100 L 0 100 Z"
                fill="url(#tealAreaGrad)"
              />
              <path
                d="M 0 92 L 35 84 L 70 77 L 105 68 L 140 59 L 175 49 L 210 38 L 245 27 L 280 18"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="70" cy="77" r="3" fill="var(--accent)" />
              <circle cx="140" cy="59" r="3" fill="var(--accent)" />
              <circle cx="210" cy="38" r="3" fill="var(--accent)" />
              <circle cx="280" cy="18" r="3" fill="var(--accent)" />
            </svg>
            <div className="flex justify-between text-[11px] mt-1 font-mono" style={{ color: "var(--text-muted)" }}>
              <span>1 yd</span>
              <span>6 yd</span>
              <span>12+ yd cushion</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="card p-5 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Route Separation Breakdown</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Top routes by mean separation (use top search to filter)
              </p>
            </div>
            <button
              onClick={() => onNavigate("insights")}
              className="text-xs font-medium cursor-pointer"
              style={{ color: "var(--accent-text)" }}
            >
              All 12 routes →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                  <th className="py-2.5 pr-3 font-medium">Route</th>
                  <th className="py-2.5 pr-3 font-medium">Depth</th>
                  <th className="py-2.5 pr-3 font-medium">Plays</th>
                  <th className="py-2.5 pr-3 font-medium">Mean (yd)</th>
                  <th className="py-2.5 pr-3 font-medium">Median (yd)</th>
                  <th className="py-2.5 text-right font-medium">Relative Scale</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                {filteredRoutes.map((r) => {
                  const bg =
                    r.depth === "Quick"
                      ? "var(--amber-soft)"
                      : r.depth === "Deep"
                        ? "var(--blue-soft)"
                        : "var(--accent-soft)";
                  const col =
                    r.depth === "Quick"
                      ? "var(--amber)"
                      : r.depth === "Deep"
                        ? "var(--blue)"
                        : "var(--accent-text)";
                  return (
                    <tr key={r.route}>
                      <td className="py-3 pr-3 font-semibold">
                        {r.route}
                        {r.rare && (
                          <span className="ml-1 text-[10px]" style={{ color: "var(--amber)" }}>
                            *
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                          style={{ background: bg, color: col }}
                        >
                          {r.depth}
                        </span>
                      </td>
                      <td className="py-3 pr-3 tabular-nums" style={{ color: "var(--text-muted)" }}>
                        {r.n.toLocaleString()}
                      </td>
                      <td className="py-3 pr-3 font-mono font-semibold">{r.mean.toFixed(2)}</td>
                      <td className="py-3 pr-3 font-mono" style={{ color: "var(--text-muted)" }}>
                        {r.median.toFixed(2)}
                      </td>
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center w-24">
                          <div
                            className="flex-1 h-1.5 rounded-full overflow-hidden"
                            style={{ background: "var(--bg-subtle)" }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(r.mean / 6.8) * 100}%`,
                                background: "var(--accent)",
                              }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Service Contract Panel */}
        <div className="card p-5 lg:col-span-4 space-y-4">
          <div>
            <h2 className="text-sm font-semibold">FastAPI Service Contract</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Live status of backend endpoints
            </p>
          </div>
          <div className="space-y-2.5 text-xs">
            {endpoints.map((ep, idx) => (
              <div
                key={ep.path}
                className={`flex items-center justify-between py-1.5 ${
                  idx < endpoints.length - 1 ? "border-b" : ""
                }`}
                style={{ borderColor: "var(--border)" }}
              >
                <span className="font-mono">{ep.path}</span>
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-medium"
                  style={{
                    background: ep.ok ? "var(--accent-soft)" : "var(--amber-soft)",
                    color: ep.ok ? "var(--accent-text)" : "var(--amber)",
                  }}
                >
                  {ep.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
