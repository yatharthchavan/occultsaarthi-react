import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";
import { DISCIPLINES } from "../data/disciplines";

export default function AnalysisHub() {
  const { activePerson } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Read custom module order saved in Settings
  const savedOrder = JSON.parse(
    localStorage.getItem("occultsaarthi_module_order") || "[]"
  );

  // Sort the 16 cards according to savedOrder
  const orderedDisciplines = [...DISCIPLINES].sort((a, b) => {
    const indexA = savedOrder.indexOf(a.id);
    const indexB = savedOrder.indexOf(b.id);
    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Your Reading · Choose your discipline
            </p>
            <h1 className="mt-1 text-2xl font-bold">
              Showing the chart of {activePerson.name}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Each draws on a different tradition — pick one to open its full reading.
            </p>
          </div>

          <Link
            to="/profile"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm hover:border-amber-400"
          >
            🕘 My Records
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orderedDisciplines.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-2xl">{item.icon}</span>
                  {item.comingSoon ? (
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-amber-300">
                      Coming soon
                    </span>
                  ) : item.costLabel ? (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                      {item.costLabel}
                    </span>
                  ) : null}
                </div>

                <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
                  {item.category}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.requiresUpload && (
                  <p className="mt-2.5 text-xs text-slate-400">
                    i Requires image upload
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-slate-800 pt-3">
                <p className="text-xs text-slate-400">
                  <strong className="text-slate-200">Best for:</strong> {item.bestFor}
                </p>

                <div className="mt-3">
                  {item.comingSoon ? (
                    <span className="inline-block text-sm font-medium text-slate-500">
                      Coming soon
                    </span>
                  ) : (
                    <Link
                      to={item.route}
                      className="inline-block rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                    >
                      Open →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {assistantOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-slate-900 p-5 text-slate-100">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-amber-400">💬 Ask Me Anything</h3>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  className="rounded px-2 py-1 text-sm text-slate-400 hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-300">
                How can I help you with {activePerson.name}&apos;s chart?
              </p>
            </div>
            <p className="text-xs text-slate-500">
              AI chat connection will be wired in the next step.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}