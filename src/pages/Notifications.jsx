import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";

const INITIAL_NOTIFICATIONS = [
  {
    id: "bugs-rewards",
    title: "Find Bugs & Win Rewards!",
    timestamp: "11/6/2026, 12:21:17 AM",
    message:
      "We've improved the app based on your valuable suggestions. Enjoy the new features! Found a bug? Reach out to us and earn FREE credits with unlimited validity as a reward for reporting it.",
    unread: true,
  },
  {
    id: "astrology-maintenance",
    title: "Astrology Services Temporarily Unavailable",
    timestamp: "10/20/2026, 8:12:18 AM",
    message:
      "We’re currently working on technical improvements to our Astrology section. The service will be available again soon. Thank you for your patience and understanding.",
    unread: true,
  },
];

export default function Notifications() {
  const { activePerson, unreadNotifications, setUnreadNotifications } = useApp();
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const handleMarkAllAsRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
    setUnreadNotifications(0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={`/analysis/${activePerson.id}`}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-amber-400"
            >
              ← Back
            </Link>
            <h1 className="text-xl font-bold text-amber-400">🔔 Notifications</h1>
          </div>

          <button
            type="button"
            onClick={handleMarkAllAsRead}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm hover:border-amber-400"
          >
            Mark all as read ({unreadNotifications})
          </button>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Your Notifications</h2>

          <div className="mt-5 space-y-4">
            {items.map((note) => (
              <div
                key={note.id}
                className={`rounded-xl border p-4 ${
                  note.unread
                    ? "border-amber-500/40 bg-slate-950/90"
                    : "border-slate-800 bg-slate-950/50"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-white">{note.title}</h3>
                  <span className="text-xs text-slate-400">{note.timestamp}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{note.message}</p>
              </div>
            ))}
          </div>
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
              <button type="button" data-open-assistant className="mt-4 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400">💬 How can I help you? Ask AI</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}