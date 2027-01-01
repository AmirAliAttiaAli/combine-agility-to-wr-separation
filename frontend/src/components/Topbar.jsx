import { Sun, Moon, Menu } from "lucide-react";

const PAGE_TITLES = {
  overview: "Overview",
  predictor: "Play Predictor",
  batch: "12-Route & Batch",
  insights: "Football Insights",
  model: "Model Card",
};

export default function Topbar({
  activePage,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
}) {
  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-7 flex items-center justify-between gap-4 bg-white/95 dark:bg-[#111a2c]/95 backdrop-blur-sm border-b border-slate-200/90 dark:border-slate-800/90 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
        >
          <Menu size={17} />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 font-medium">
            NFL Big Data Bowl 2027
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">/</span>
          <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
            {PAGE_TITLES[activePage] || "WR Separation"}
          </span>
        </div>
      </div>

      {/* Segmented Light / Dark Switch */}
      <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-xs shrink-0">
        <button
          onClick={() => onToggleTheme(false)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium cursor-pointer transition ${
            !isDark
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Sun size={12} />
          Light
        </button>
        <button
          onClick={() => onToggleTheme(true)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium cursor-pointer transition ${
            isDark
              ? "bg-[#111a2c] text-slate-100 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Moon size={12} />
          Dark
        </button>
      </div>
    </header>
  );
}
