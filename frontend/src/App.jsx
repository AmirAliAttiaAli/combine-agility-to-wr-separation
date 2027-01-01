import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import OverviewPage from "./pages/OverviewPage";
import PredictorPage from "./pages/PredictorPage";
import BatchPage from "./pages/BatchPage";
import InsightsPage from "./pages/InsightsPage";
import ModelCardPage from "./pages/ModelCardPage";
import { getMetadata } from "./api/client";
import { DEFAULT_ROUTES, SAMPLE_PRESETS } from "./constants/football";

function buildInitialForm() {
  const vals = SAMPLE_PRESETS.complete.values;
  const out = {};
  for (const [k, v] of Object.entries(vals)) out[k] = String(v);
  return out;
}

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem("wr-sep-theme") === "dark");

  const [metadata, setMetadata] = useState(null);
  const [apiError, setApiError] = useState("");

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
        const m = await getMetadata();
        if (!active) return;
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
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          activePage={activePage}
          isDark={isDark}
          onToggleTheme={setIsDark}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-7 max-w-[1280px] w-full mx-auto">
          <div className={activePage === "overview" ? "" : "hidden"}>
            <OverviewPage metadata={metadata} onNavigate={setActivePage} />
          </div>
          <div className={activePage === "predictor" ? "" : "hidden"}>
            <PredictorPage
              routes={routes}
              formValues={formValues}
              setFormValues={setFormValues}
              cushionUnknown={cushionUnknown}
              setCushionUnknown={setCushionUnknown}
              onNavigate={setActivePage}
            />
          </div>
          <div className={activePage === "batch" ? "" : "hidden"}>
            <BatchPage routes={routes} formValues={formValues} />
          </div>
          <div className={activePage === "insights" ? "" : "hidden"}>
            <InsightsPage isActive={activePage === "insights"} />
          </div>
          <div className={activePage === "model" ? "" : "hidden"}>
            <ModelCardPage metadata={metadata} apiError={apiError} />
          </div>
        </main>
      </div>
    </div>
  );
}
