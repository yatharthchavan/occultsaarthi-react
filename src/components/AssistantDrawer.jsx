import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AssistantDrawer({ open, onClose }) {
  const { activePerson, askChartAssistant } = useApp();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `How can I help you with ${activePerson.name}'s chart today?`,
    },
  ]);

  if (!open) return null;

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const reply = await askChartAssistant(trimmed);
    setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
      <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-slate-800 bg-slate-900 p-5 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-amber-400">💬 Ask Me Anything</h3>
            <p className="text-xs text-slate-400">Chart: {activePerson.name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded px-2 py-1 text-sm text-slate-400 hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-3 text-sm ${
                msg.role === "user"
                  ? "ml-8 bg-amber-500 text-slate-950 font-medium"
                  : "mr-6 border border-slate-800 bg-slate-950 text-slate-200"
              }`}
            >
              {msg.text}
            </div>
          ))}
          {loading && (
            <p className="text-xs text-slate-400">Thinking about your chart...</p>
          )}
        </div>

        <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-800 pt-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about career, dasha, lucky numbers..."
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-95 disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}