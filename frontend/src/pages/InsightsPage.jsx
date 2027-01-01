import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getAthleticInsights, getRouteInsights } from "../api/client";

export default function InsightsPage({ isActive }) {
  const [activeTab, setActiveTab] = useState("routes");
  const [loading, setLoading] = useState(false);
  const [routeRes, setRouteRes] = useState(null);
  const [athleticRes, setAthleticRes] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    setErrMsg("");
    try {
      const [r, a] = await Promise.all([getRouteInsights(), getAthleticInsights()]);
      setRouteRes(r);
      setAthleticRes(a);
    } catch (err) {
      setErrMsg(err.message || "Could not load football insights.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
    if (isActive && (!routeRes?.ready || !athleticRes?.ready)) {
      fetchAll();
    }
  }, [isActive]);

  const current = activeTab === "routes" ? routeRes : athleticRes;
  const routesData = routeRes?.ready ? routeRes.data : null;
  const athleticData = athleticRes?.ready ? athleticRes.data : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Football Insights</h1>
          <p className="text-xs sm:text-sm mt-0.5 text-slate-500 dark:text-slate-400">
            Route-level separation distributions and Combine athletic profile analysis
          </p>
        </div>
        <button
          onClick={fetchAll}
          disabled={loading}
          className="btn-outline flex items-center gap-1.5 text-xs"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          onClick={() => setActiveTab("routes")}
          className={activeTab === "routes" ? "btn-primary" : "btn-outline"}
        >
          Route-Specific Separation
        </button>
        <button
          onClick={() => setActiveTab("athletic")}
          className={activeTab === "athletic" ? "btn-primary" : "btn-outline"}
        >
          Athletic Profile vs. Separation
        </button>
      </div>

      {errMsg && (
        <div className="card p-5 text-xs border-rose-500 text-rose-500">{errMsg}</div>
      )}

      {!errMsg && current && !current.ready && (
        <div className="card p-10 text-center space-y-2">
          <div className="text-xs font-mono font-medium text-amber-500">
            Data Not Available Yet
          </div>
          <p className="text-xs max-w-lg mx-auto text-slate-500 dark:text-slate-400">
            {current.detail}
          </p>
        </div>
      )}

      {/* ==================== TAB 1: ROUTE INSIGHTS ==================== */}
      {!errMsg && activeTab === "routes" && routesData && (
        <div className="space-y-5">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="card p-4">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Total Plays</div>
              <div className="text-xl font-bold tabular-nums mt-1">
                {routesData.sample_size_plays.toLocaleString()}
              </div>
            </div>
            <div className="card p-4">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Unique WRs</div>
              <div className="text-xl font-bold tabular-nums mt-1">{routesData.unique_wrs}</div>
            </div>
            <div className="card p-4">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Overall Mean</div>
              <div className="text-xl font-bold font-mono tabular-nums mt-1">
                {routesData.overall_mean_separation.toFixed(2)} yd
              </div>
            </div>
            <div className="card p-4">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Overall Median</div>
              <div className="text-xl font-bold font-mono tabular-nums mt-1">
                {routesData.overall_median_separation.toFixed(2)} yd
              </div>
            </div>
          </div>

          {/* 12-Route Table & Visual Bars */}
          <div className="card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold">Separation Across All 12 Routes</h2>
                <p className="text-xs mt-0.5 text-slate-500 dark:text-slate-400">
                  Mean, median, interquartile range (P25-P75), and average pre-snap cushion
                </p>
              </div>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">
                * Small sample (&lt; 100 plays)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3 font-medium">Route</th>
                    <th className="py-2.5 pr-3 font-medium">Plays</th>
                    <th className="py-2.5 pr-3 font-medium">WRs</th>
                    <th className="py-2.5 pr-3 font-medium">Mean</th>
                    <th className="py-2.5 pr-3 font-medium">Median</th>
                    <th className="py-2.5 pr-3 font-medium">P25 - P75</th>
                    <th className="py-2.5 pr-3 font-medium">Avg Cushion</th>
                    <th className="py-2.5 w-36 font-medium">Distribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {routesData.routes.map((r) => (
                    <tr key={r.route_ran}>
                      <td className="py-2.5 pr-3 font-semibold">
                        {r.route_ran}
                        {r.small_sample && (
                          <span className="ml-1 text-amber-500" title="Small sample size">*</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums text-slate-500 dark:text-slate-400">
                        {r.total_plays.toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums text-slate-500 dark:text-slate-400">
                        {r.unique_wrs}
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-semibold">
                        {r.mean_separation.toFixed(2)} yd
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-500 dark:text-slate-400">
                        {r.median_separation.toFixed(2)}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-500 dark:text-slate-400">
                        {r.p25.toFixed(2)} - {r.p75.toFixed(2)}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-500 dark:text-slate-400">
                        {r.mean_cushion != null ? `${r.mean_cushion.toFixed(2)} yd` : "--"}
                      </td>
                      <td className="py-2.5">
                        <div className="relative h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              r.small_sample ? "bg-amber-400" : "bg-teal-500"
                            }`}
                            style={{ width: `${Math.min(100, (r.mean_separation / 7.0) * 100)}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Findings & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-5 space-y-2.5 text-xs">
              <h3 className="text-sm font-semibold">Key Football Findings</h3>
              <ul className="space-y-2 list-disc pl-4 text-slate-600 dark:text-slate-300">
                {routesData.findings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="card p-5 space-y-2.5 text-xs">
              <h3 className="text-sm font-semibold">Limitations</h3>
              <ul className="space-y-2 list-disc pl-4 text-slate-500 dark:text-slate-400">
                {routesData.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ATHLETIC PROFILE INSIGHTS ==================== */}
      {!errMsg && activeTab === "athletic" && athleticData && (
        <div className="space-y-5">
          {/* Speed Tiers Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {athleticData.speed_tiers.map((t) => (
              <div key={t.tier} className="card p-4 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.tier}
                </div>
                <div className="text-xl font-bold font-mono tabular-nums">
                  {t.mean_separation.toFixed(2)}{" "}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">yd mean</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.unique_wrs} WRs · {t.total_plays.toLocaleString()} plays
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Diverging Correlations Chart (7 cols) */}
            <div className="card p-5 lg:col-span-7 space-y-4">
              <div>
                <h2 className="text-sm font-semibold">Combine Traits vs. Player Mean Separation</h2>
                <p className="text-xs mt-0.5 text-slate-500 dark:text-slate-400">
                  Player-level Pearson r (WRs with ≥ {athleticData.min_plays_for_corr} plays)
                </p>
              </div>
              <div className="space-y-2.5 text-xs">
                {athleticData.correlations.map((c) => {
                  const pct = Math.min(100, (Math.abs(c.pearson_r) / 0.35) * 100);
                  const pos = c.pearson_r >= 0;
                  return (
                    <div key={c.feature} className="flex items-center gap-3">
                      <span className="w-36 truncate text-slate-700 dark:text-slate-200 font-medium">
                        {c.label}
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pos ? "bg-teal-500" : "bg-rose-400 dark:bg-rose-500"
                          }`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                      <span
                        className={`w-14 text-right font-mono font-medium ${
                          pos ? "text-teal-600 dark:text-teal-400" : "text-rose-500 dark:text-rose-400"
                        }`}
                      >
                        {pos ? "+" : ""}
                        {c.pearson_r.toFixed(3)}
                      </span>
                      <span className="w-12 text-right font-mono text-[11px] text-slate-400">
                        n={c.n_players}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top 10 WRs Table (5 cols) */}
            <div className="card p-5 lg:col-span-5 space-y-4">
              <div>
                <h2 className="text-sm font-semibold">Top 10 WRs by Mean Separation</h2>
                <p className="text-xs mt-0.5 text-slate-500 dark:text-slate-400">
                  Minimum 150 plays (2023-2025)
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-2 font-medium">Player</th>
                      <th className="py-2 pr-2 font-medium">Plays</th>
                      <th className="py-2 pr-2 font-medium">40-Yd</th>
                      <th className="py-2 text-right font-medium">Mean</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                    {athleticData.top_players.map((p) => (
                      <tr key={p.display_name}>
                        <td className="py-2 pr-2 font-medium">
                          {p.display_name}
                          <span className="ml-1.5 text-[10px] text-slate-400">'{String(p.draft_year).slice(-2)}</span>
                        </td>
                        <td className="py-2 pr-2 tabular-nums text-slate-500 dark:text-slate-400">
                          {p.plays}
                        </td>
                        <td className="py-2 pr-2 font-mono text-slate-500 dark:text-slate-400">
                          {p.forty != null ? `${p.forty.toFixed(2)}s` : "--"}
                        </td>
                        <td className="py-2 text-right font-mono font-semibold text-teal-600 dark:text-teal-400">
                          {p.mean_separation.toFixed(2)} yd
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Findings & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-5 space-y-2.5 text-xs">
              <h3 className="text-sm font-semibold">Key Athletic Findings</h3>
              <ul className="space-y-2 list-disc pl-4 text-slate-600 dark:text-slate-300">
                {athleticData.findings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="card p-5 space-y-2.5 text-xs">
              <h3 className="text-sm font-semibold">Limitations</h3>
              <ul className="space-y-2 list-disc pl-4 text-slate-500 dark:text-slate-400">
                {athleticData.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
