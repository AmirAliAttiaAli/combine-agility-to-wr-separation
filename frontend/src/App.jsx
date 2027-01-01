import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import OverviewPage from "./pages/OverviewPage";
import PredictorPage from "./pages/PredictorPage";
import BatchPage from "./pages/BatchPage";
import InsightsPage from "./pages/InsightsPage";
import ModelCardPage from "./pages/ModelCardPage";
import { getHealth, getMetadata } from "./api/client";
import { DEFAULT_ROUTES, SAMPLE_PRESETS } from "./constants/football";

function buildInitialForm() {
  const vals = SAMPLE_PRESETS.complete.values;
  const out = {};
  for (const [k, v] of Object.entries(vals)) out[k] = String(v);
  return out;
}

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem("wr-sep-theme") === "dark");

  const [health, setHealth] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [apiError, setApiError] = useState("");
  const [insightStatus, setInsightStatus] = useState({ routes: "pending", athletic: "pending" });

  // Shared WR profile state between Predictor and 12-Route Batch
  const [formValues, setFormValues] = useState(buildInitialForm);
  const [cushionUnknown, setCushionUnknown] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("wr-sep-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    let active = true;
    async function loadBootData() {
      try {
        const [h, m] = await Promise.all([getHealth(), getMetadata()]);
        if (!active) return;
        setHealth(h);
        setMetadata(m);
        setApiError("");
      } catch (err) {
        if (!active) return;
        setApiError(err.message || "Cannot reach FastAPI backend");
      }
    }
    loadBootData();
    return () => {
      active = false;
    };
  }, []);

  const routes = metadata?.route_categories || DEFAULT_ROUTES;

  return (
    <div className="min-h-screen flex bg-[#f4f6f9] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        health={health}
        apiError={apiError}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          activePage={activePage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isDark={isDark}
          onToggleTheme={setIsDark}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-7 max-w-[1280px] w-full mx-auto">
          {activePage === "overview" && (
            <OverviewPage
              metadata={metadata}
              health={health}
              apiError={apiError}
              insightStatus={insightStatus}
              searchQuery={searchQuery}
              onNavigate={setActivePage}
            />
          )}
          {activePage === "predictor" && (
            <PredictorPage
              routes={routes}
              formValues={formValues}
              setFormValues={setFormValues}
              cushionUnknown={cushionUnknown}
              setCushionUnknown={setCushionUnknown}
              onNavigate={setActivePage}
            />
          )}
          {activePage === "batch" && (
            <BatchPage routes={routes} formValues={formValues} />
          )}
          {activePage === "insights" && (
            <InsightsPage onStatusUpdate={setInsightStatus} />
          )}
          {activePage === "model" && (
            <ModelCardPage metadata={metadata} apiError={apiError} />
          )}
        </main>
      </div>
    </div>
  );
}
