import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getAthleticInsights, getRouteInsights } from "../api/client";

export default function InsightsPage({ onStatusUpdate }) {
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
      onStatusUpdate?.({
        routes: r.ready ? "ready" : "pending",
        athletic: a.ready ? "ready" : "pending",
      });
    } catch (err) {
      setErrMsg(err.message || "Could not connect to insights endpoints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const current = activeTab === "routes" ? routeRes : athleticRes;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Football Insights</h1>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Precomputed analytics from <span className="font-mono">GET /insights/routes</span> &amp;{" "}
            <span className="font-mono">GET /insights/athletic-profile</span>
          </p>
        </div>
        <button onClick={fetchAll} disabled={loading} className="btn-outline flex items-center gap-1.5 text-xs">
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex items-center gap-2 text-xs">
        <button
          onClick={() => setActiveTab("routes")}
          className={activeTab === "routes" ? "btn-primary" : "btn-outline"}
        >
          Insight 2: Route-Specific Separation
        </button>
        <button
          onClick={() => setActiveTab("athletic")}
          className={activeTab === "athletic" ? "btn-primary" : "btn-outline"}
        >
          Insight 1: Athletic Profile vs. Separation
        </button>
      </div>

      {errMsg && (
        <div
          className="card p-5 text-xs border"
          style={{ borderColor: "var(--rose)", color: "var(--rose)" }}
        >
          {errMsg}
        </div>
      )}

      {!errMsg && current && !current.ready && (
        <div className="card p-10 text-center space-y-2">
          <div className="text-xs font-mono font-medium" style={{ color: "var(--amber)" }}>
            HTTP 503 — Service Unavailable
          </div>
          <h2 className="text-sm font-semibold">Precomputed Insights Data Not Available Yet</h2>
          <p className="text-xs max-w-lg mx-auto" style={{ color: "var(--text-muted)" }}>
            {current.detail ||
              "Waiting for the analytics team to add insights JSON files to backend/data/."}
          </p>
        </div>
      )}

      {!errMsg && current && current.ready && (
        <div className="card p-5 space-y-3">
          <h2 className="text-sm font-semibold">
            {activeTab === "routes" ? "Route-Specific Insights" : "Athletic Profile Insights"}
          </h2>
          <pre
            className="text-xs font-mono p-3.5 rounded-lg overflow-x-auto border"
            style={{ background: "var(--bg-page)", borderColor: "var(--border)" }}
          >
            {JSON.stringify(current.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
