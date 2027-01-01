import {
  LayoutGrid,
  Target,
  Layers,
  TrendingUp,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

const NAV_GROUPS = [
  {
    title: "Workspace",
    items: [
      { id: "overview", label: "Overview", icon: LayoutGrid },
      { id: "predictor", label: "Play Predictor", icon: Target, badge: "Live" },
      { id: "batch", label: "12-Route & Batch", icon: Layers, badge: "12" },
    ],
  },
  {
    title: "Analytics",
    items: [
      { id: "insights", label: "Football Insights", icon: TrendingUp },
      { id: "model", label: "Model Card", icon: FileText },
    ],
  },
];

function SidebarBody({
  activePage,
  onNavigate,
  collapsed,
  onToggleCollapse,
  onCloseMobile,
}) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#111a2c] border-r border-slate-200/90 dark:border-slate-800/90 select-none">
      {/* Brand Header */}
      <div
        className={`h-16 flex items-center border-b border-slate-200/80 dark:border-slate-800/80 shrink-0 ${
          collapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <div
          onClick={collapsed ? onToggleCollapse : undefined}
          title={collapsed ? "Expand sidebar" : undefined}
          className={`flex items-center gap-2.5 min-w-0 ${
            collapsed ? "cursor-pointer" : ""
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-[#0f2942] dark:bg-teal-500/15 dark:border dark:border-teal-500/30 flex items-center justify-center shrink-0 shadow-xs">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2.2"
            >
              <path d="M4 6h16M4 12h16M4 18h16M9 4v16M15 4v16" />
            </svg>
          </div>
          {!collapsed && (
            <div className="leading-tight min-w-0">
              <div className="font-bold text-sm tracking-tight text-slate-900 dark:text-slate-100 truncate">
                WR Separation
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                BDB 2027 Analytics
              </div>
            </div>
          )}
        </div>

        {onToggleCollapse && !collapsed && (
          <button
            onClick={onToggleCollapse}
            title="Collapse sidebar"
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <PanelLeftClose size={15} />
          </button>
        )}

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="md:hidden flex items-center justify-center w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {group.title}
              </div>
            )}
            <div className="space-y-1">
              {group.items.map(({ id, label, icon: Icon, badge }) => {
                const active = activePage === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      onNavigate(id);
                      onCloseMobile?.();
                    }}
                    title={collapsed ? label : undefined}
                    className={`group relative w-full flex items-center ${
                      collapsed ? "justify-center px-2" : "justify-between px-3"
                    } py-2.5 rounded-lg text-[13px] transition-all cursor-pointer ${
                      active
                        ? "bg-teal-50/90 dark:bg-teal-500/12 text-teal-800 dark:text-teal-300 font-semibold"
                        : "text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-teal-600 dark:bg-teal-400" />
                    )}

                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        size={17}
                        className={`shrink-0 transition-colors ${
                          active
                            ? "text-teal-700 dark:text-teal-300"
                            : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200"
                        }`}
                      />
                      {!collapsed && <span className="truncate">{label}</span>}
                    </span>

                    {!collapsed && badge && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                          active
                            ? "bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-200"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Expand button at bottom when collapsed */}
      {onToggleCollapse && collapsed && (
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 flex justify-center shrink-0">
          <button
            onClick={onToggleCollapse}
            title="Expand sidebar"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <PanelLeftOpen size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Sidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      <aside
        className={`hidden md:block shrink-0 sticky top-0 h-screen transition-all duration-200 ${
          collapsed ? "w-[74px]" : "w-64"
        }`}
      >
        <SidebarBody
          activePage={activePage}
          onNavigate={onNavigate}
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <div className="relative w-64 max-w-[82vw] h-full z-10 shadow-xl">
            <SidebarBody
              activePage={activePage}
              onNavigate={onNavigate}
              collapsed={false}
              onCloseMobile={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}
