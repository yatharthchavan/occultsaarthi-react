import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function TopNavbar({ onOpenAssistant }) {
  const {
    credits,
    unreadNotifications,
    toggleTheme,
    activePerson,
    t,
  } = useApp();
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/analysis/");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            to={`/analysis/${activePerson.id}`}
            className="text-lg font-bold tracking-tight text-amber-400"
          >
            ✦ OccultSaarthi
          </Link>

          {!isDashboard && (
            <Link
              to={`/analysis/${activePerson.id}`}
              className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-amber-400"
            >
              ← {t("dashboard")}
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            to="/notifications"
            className="relative rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400"
          >
            🔔
            {unreadNotifications > 0 && (
              <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                {unreadNotifications}
              </span>
            )}
          </Link>

          <Link
            to="/reports"
            className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:border-amber-400"
          >
            🪙 {credits} {t("credits")}
          </Link>

          <Link
            to="/settings"
            className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:border-amber-400"
            title={t("settings")}
          >
            ⚙️
          </Link>

          <Link
            to="/support"
            className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:border-amber-400"
            title={t("support")}
          >
            🛟
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:border-amber-400"
            title="Toggle Theme"
          >
            🌓
          </button>

          <button
            type="button"
            onClick={onOpenAssistant}
            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:opacity-95"
          >
            💬 {t("askAnything")}
          </button>

          <Link
            to="/profile"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/50 bg-amber-500/15 text-xs font-bold text-amber-300 hover:border-amber-400"
            title={activePerson.name}
          >
            {activePerson.name?.charAt(0)?.toUpperCase() || "G"}
          </Link>
        </div>
      </div>
    </header>
  );
}