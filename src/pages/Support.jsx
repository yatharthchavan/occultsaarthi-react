import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";

export default function Support() {
  const { activePerson } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [tickets, setTickets] = useState([]);

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Please enter both a Ticket Title and Description.");
      return;
    }

    const newTicket = {
      id: `TCK-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      description: description.trim(),
      screenshotName,
      status: "Open",
      createdAt: new Date().toLocaleString(),
    };

    setTickets((prev) => [newTicket, ...prev]);
    setTitle("");
    setDescription("");
    setScreenshotName("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center gap-3">
          <Link
            to={`/analysis/${activePerson.id}`}
            className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-amber-400"
          >
            ← Back
          </Link>
          <h1 className="text-xl font-bold text-amber-400">🛟 Support Center</h1>
        </div>

        {/* Ticket Form */}
        <form
          onSubmit={handleSubmitTicket}
          className="rounded-xl border border-slate-800 bg-slate-900/70 p-6"
        >
          <h2 className="text-lg font-bold text-white">How can we help?</h2>
          <p className="mt-1 text-xs text-slate-400">
            Ran into a problem or have a question? Submit a ticket below and our team will get back
            to you.
          </p>

          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300">Ticket Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Can't download my report PDF"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white"
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-300">Description</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell us what happened, what you expected, and any steps to reproduce the issue."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white"
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-300">
              Screenshot (optional)
            </label>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setScreenshotName(e.target.files?.[0]?.name || "")}
                className="text-xs text-slate-300"
              />
              {screenshotName && (
                <span className="text-xs text-amber-400">Selected: {screenshotName}</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            Submit Ticket
          </button>
        </form>

        {/* Your Tickets */}
        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Your Tickets</h2>

          {tickets.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400">
              You haven&apos;t submitted any support tickets yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-white">
                      {t.title}{" "}
                      <span className="text-xs font-normal text-amber-400">({t.id})</span>
                    </h3>
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs text-amber-300">
                      {t.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">{t.description}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    Submitted: {t.createdAt}
                    {t.screenshotName ? ` · Attachment: ${t.screenshotName}` : ""}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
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