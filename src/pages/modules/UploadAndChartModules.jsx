import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../../components/TopNavbar";
import { useApp } from "../../context/AppContext";

export function AstrologyPage() {
  const { activePerson, credits, setCredits } = useApp();
  const [birthTime, setBirthTime] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!birthTime) {
      alert("Please enter exact birth time, or use Vedic Cards below.");
      return;
    }
    if (credits < 100) {
      alert("You need 100 credits for a Vedic Birth Chart.");
      return;
    }
    setCredits((prev) => prev - 100);
    setResult(
      `Vedic Birth Chart generated for ${activePerson.name} (${activePerson.dob} at ${birthTime}, ${activePerson.place}).`
    );
  };

  return (
    <ModuleLayout title="🪐 Astrology" category="VEDIC BIRTH CHART · 100 CREDITS">
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200">
        Since your exact birth time is unavailable, an accurate astrology chart cannot be
        generated. Enter your birth time below, or switch to{" "}
        <Link to="/analysis/vedic-cards" className="font-bold underline">
          Vedic Cards (10 Credits)
        </Link>{" "}
        which doesn&apos;t require your birth time.
      </div>

      <form onSubmit={handleGenerate} className="mt-5 space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Exact Birth Time (HH:MM)</label>
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            className="mt-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Generate Astrology Chart (100 Credits)
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          {result}
        </div>
      )}
    </ModuleLayout>
  );
}

export function PalmistryPage() {
  const { activePerson, credits, setCredits } = useApp();
  const [palmFile, setPalmFile] = useState("");
  const [hand, setHand] = useState("Right Hand");
  const [result, setResult] = useState("");

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!palmFile) {
      alert("Please upload a clear photo of your palm first.");
      return;
    }
    if (credits < 50) {
      alert("You need 50 credits for Palmistry analysis.");
      return;
    }
    setCredits((prev) => prev - 50);
    setResult(
      `Hast Rekha Shastra reading ready for ${activePerson.name} (${hand} — ${palmFile}): Life Line, Heart Line, Head Line, and Fate Line analyzed.`
    );
  };

  return (
    <ModuleLayout title="🖐️ Palmistry" category="HAST REKHA SHASTRA · 50 CREDITS">
      <form onSubmit={handleAnalyze} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Select Palm</label>
          <select
            value={hand}
            onChange={(e) => setHand(e.target.value)}
            className="mt-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          >
            <option>Right Hand</option>
            <option>Left Hand</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-slate-300">Upload Clear Palm Photo*</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPalmFile(e.target.files?.[0]?.name || "")}
            className="mt-1 block text-xs text-slate-300"
          />
          {palmFile && <p className="mt-1 text-xs text-amber-400">Selected: {palmFile}</p>}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Analyze Palm (50 Credits)
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          {result}
        </div>
      )}
    </ModuleLayout>
  );
}

export function VastuPage() {
  const { credits, setCredits } = useApp();
  const [floorPlan, setFloorPlan] = useState("");
  const [spaceType, setSpaceType] = useState("Home / Residence");
  const [facing, setFacing] = useState("North");
  const [result, setResult] = useState("");

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!floorPlan) {
      alert("Please upload your floor plan image.");
      return;
    }
    if (credits < 200) {
      alert("You need 200 credits for Vastu Shakti Chakra analysis.");
      return;
    }
    setCredits((prev) => prev - 200);
    setResult(
      `Vastu & Shakti Chakra directional analysis completed for ${spaceType} (${facing}-facing, file: ${floorPlan}).`
    );
  };

  return (
    <ModuleLayout title="🏠 Vastu" category="SPATIAL & DIRECTIONAL · 200 CREDITS">
      <form onSubmit={handleAnalyze} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-300">Property Type</label>
            <select
              value={spaceType}
              onChange={(e) => setSpaceType(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option>Home / Residence</option>
              <option>Office / Workspace</option>
              <option>Commercial Shop</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-300">Main Entrance Direction</label>
            <select
              value={facing}
              onChange={(e) => setFacing(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option>North</option>
              <option>North-East</option>
              <option>East</option>
              <option>South-East</option>
              <option>South</option>
              <option>South-West</option>
              <option>West</option>
              <option>North-West</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-300">Upload Floor Plan Image*</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFloorPlan(e.target.files?.[0]?.name || "")}
            className="mt-1 block text-xs text-slate-300"
          />
          {floorPlan && <p className="mt-1 text-xs text-amber-400">Selected: {floorPlan}</p>}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Place Shakti Chakra &amp; Analyze (200 Credits)
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          {result}
        </div>
      )}
    </ModuleLayout>
  );
}

export function VedicCardsPage() {
  const { credits, setCredits } = useApp();
  const [question, setQuestion] = useState("");
  const [drawnCard, setDrawnCard] = useState("");

  const CARDS = [
    "Surya (The Sun) — Clarity, leadership, and decisive forward movement.",
    "Chandra (The Moon) — Intuition, emotional harmony, and patience.",
    "Brihaspati (Jupiter) — Wisdom, mentorship, and auspicious expansion.",
    "Shani (Saturn) — Discipline, steady effort, and lasting foundation.",
  ];

  const handleDraw = (e) => {
    e.preventDefault();
    if (!question.trim()) {
      alert("Please focus on a question and type it first.");
      return;
    }
    if (credits < 10) {
      alert("You need 10 credits for Vedic Cards divination.");
      return;
    }
    setCredits((prev) => prev - 10);
    const pick = CARDS[Math.floor(Math.random() * CARDS.length)];
    setDrawnCard(pick);
  };

  return (
    <ModuleLayout title="🃏 Vedic Cards" category="CARD DIVINATION · 10 CREDITS">
      <form onSubmit={handleDraw} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Your Question</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a focused question..."
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Draw Vedic Card (10 Credits)
        </button>
      </form>

      {drawnCard && (
        <div className="mt-4 rounded-lg border border-amber-500/40 bg-slate-950 p-4 text-sm text-amber-200">
          <strong>Drawn Card:</strong> {drawnCard}
        </div>
      )}
    </ModuleLayout>
  );
}

export function ModuleLayout({ title, category, children }) {
  const { activePerson } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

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
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {category}
            </p>
            <h1 className="text-xl font-bold text-white">{title}</h1>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">{children}</div>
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