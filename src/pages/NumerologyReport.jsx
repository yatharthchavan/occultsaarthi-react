import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AssistantDrawer from "../components/AssistantDrawer";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";
import { OccultApi } from "../services/api";

const TABS = [
  "Live Interpretation",
  "Analysis Chart",
  "Dasha Timeline",
  "Upcoming Years",
  "Reports",
];

const NUMBER_INTERPRETATIONS = [
  {
    number: "1",
    title: "Number 1 — 1 (The Sun)",
    quote: "Confidence, leadership, great management, authority, fame — and stubbornness.",
    personality:
      "At its core, the number 1 carries the energy of the Sun — originality, willpower, and the drive to stand at the center of your own life rather than the edge of someone else's. Behaviorally, you tend to think in terms of outcomes rather than process — you want to know where something is going, not just how it works. When this energy is balanced, it shows up as confident, generous leadership: people follow you because they trust your judgment, not because they fear your temper.",
    strength:
      "Your natural strengths include decisiveness, a genuine capacity to inspire others without trying too hard, and an instinct for spotting opportunity before most people notice it's there.",
    challenge:
      "When it tips out of balance, the same drive can curdle into impatience, a need to always be right, or a difficulty accepting help even when you clearly need it.",
    impact:
      "Practically, the most useful discipline for a 1 is pausing before reacting — the extra few seconds before you speak often turn a command into an invitation, and that shift changes how far people are willing to follow you.",
  },
  {
    number: "2",
    title: "Number 2 — 2 (The Moon)",
    quote: "Soft-hearted, attractive, highly creative, emotional, an attention seeker.",
    personality:
      "The number 2 carries the Moon's energy — receptivity, emotional intelligence, and an ability to read a room that most people spend years trying to learn. Behaviorally, you process the world through feeling first and logic second, which is a strength in relationships and can be a liability in fast-moving decisions.",
    strength:
      "Your natural strengths include deep empathy, genuine diplomatic skill, and a memory for emotional detail that makes people feel truly seen around you.",
    challenge:
      "When it tips out of balance, it can become anxiety, people-pleasing at your own expense, or a tendency to absorb everyone else's moods as if they were your own.",
    impact:
      "Practically, the most useful discipline for a 2 is learning to name a feeling before acting on it — a short pause between 'I feel this' and 'therefore I must do that' protects you from decisions made purely to keep the peace.",
  },
  {
    number: "3",
    title: "Number 3 — 3 (Jupiter)",
    quote: "Wise, natural leader, disciplined, family-loving, high morals, spiritual.",
    personality:
      "The number 3 carries Jupiter's energy — expansion, wisdom, and a natural gift for teaching even when you're not trying to. Behaviorally, you tend to see the bigger picture quickly, sometimes before you've worked out the smaller details, and you hold both yourself and the people you love to high standards.",
    strength:
      "Your natural strengths include genuine optimism, an ability to make complicated ideas feel simple, and a warmth that makes people want to learn from you rather than feel lectured.",
    challenge:
      "When it tips out of balance, it can become over-idealism, a tendency to overcommit, or frustration when others don't meet the standard you've quietly set for them.",
    impact:
      "Practically, the most useful discipline for a 3 is finishing what you start before reaching for the next big idea — your vision is real, but it only becomes valuable to others once it's followed all the way through.",
  },
  {
    number: "8",
    title: "Number 8 — 8 (Saturn)",
    quote: "Hardworking, faces delays, deep thinker, down-to-earth, loves justice.",
    personality:
      "The number 8 carries Saturn's energy — discipline, patience, and the kind of long-term reward that only comes from sustained effort. Behaviorally, you tend to take life seriously and measure success by what's actually been built, not by how it looks along the way.",
    strength:
      "Your natural strengths include real resilience, a strong sense of fairness, and a work ethic that eventually outlasts everyone who doubted it.",
    challenge:
      "When it tips out of balance, it can become rigidity, a tendency to carry burdens alone rather than ask for help, or frustration when the world doesn't reward effort as quickly as it should.",
    impact:
      "Practically, the most useful discipline for an 8 is celebrating progress before the entire goal is finished — Saturn rewards the patient, but patience is easier to sustain when you let yourself notice the ground you've already covered.",
  },
];

const LOCKED_SECTIONS = [
  "Right Now",
  "Safe Action Dates",
  "Tactical Period Breakdown",
  "Career: Job vs Business",
  "Profession Fit",
  "Lucky Elements",
];

function reduceToSingleDigit(num) {
  let n = Math.abs(Number(num) || 0);
  while (n > 9) {
    n = String(n)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return n || 1;
}

function calculateCoreNumbers(dob = "01-01-2000") {
  const digits = dob.replace(/\D/g, "");
  if (digits.length < 8) {
    return { basic: 1, destiny: 4, prominent: 1 };
  }
  const day = Number(digits.slice(0, 2));
  const basic = reduceToSingleDigit(day);
  const totalSum = digits.split("").reduce((sum, d) => sum + Number(d), 0);
  const destiny = reduceToSingleDigit(totalSum);
  return { basic, destiny, prominent: basic };
}

export default function NumerologyReport() {
  const { reportId } = useParams();
  const { activePerson, credits, spendCredits, t } = useApp();
  const [activeTab, setActiveTab] = useState("Live Interpretation");
  const [unlockedDasha, setUnlockedDasha] = useState(false);
  const [rating, setRating] = useState(0);
  const [showFeedback, setShowFeedback] = useState(true);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const coreNumbers = calculateCoreNumbers(activePerson.dob);

  useEffect(() => {
    const targetId = reportId || "1d05325f-a612-4a2d-ab77-691f9aa00fff";
    OccultApi.getReportById(targetId, "en", null);
    OccultApi.trackVisit({ reportId: targetId, page: "report" }, null);
  }, [reportId]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    OccultApi.trackSectionOpen({ section: tab, reportId: reportId || "default" }, null);
  };

  const handleUnlockDasha = async () => {
    if (unlockedDasha) return;
    const ok = await spendCredits(5, "dasha_full_details");
    if (!ok) {
      alert("You need at least 5 credits to unlock full Mahadasha & Antardasha details.");
      return;
    }
    setUnlockedDasha(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={`/analysis/${activePerson.id}`}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-amber-400"
            >
              ← Back
            </Link>
            <span className="text-lg font-bold text-amber-400">
              🔢 {t("numerologyReport")}
            </span>
          </div>

          <Link
            to="/profile"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm hover:border-amber-400"
          >
            🕘 {t("myRecords")}
          </Link>
        </div>

        {/* Person Header */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-white">{activePerson.name}</h1>
              <p className="mt-1 text-sm text-slate-400">
                Born {activePerson.dob} · {activePerson.place}
              </p>
            </div>
            <Link
              to="/profile"
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:border-amber-400"
            >
              ✏️ {t("editProfile")}
            </Link>
          </div>

          {/* Sub-navigation Tabs */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${
                  activeTab === tab
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-800 text-slate-300 hover:opacity-90"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Core Numbers */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">{t("basicNumber")}</p>
            <p className="mt-1 text-2xl font-bold text-amber-400">{coreNumbers.basic}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">{t("destinyNumber")}</p>
            <p className="mt-1 text-2xl font-bold text-amber-400">{coreNumbers.destiny}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">{t("prominentNumber")}</p>
            <p className="mt-1 text-2xl font-bold text-amber-400">{coreNumbers.prominent}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">{t("supportive")}</p>
            <p className="mt-1 text-2xl font-bold text-slate-200">None</p>
          </div>
        </div>

        {/* Grids */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-white">{t("yourGrids")}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="font-bold text-amber-400">{t("originalBirthGrid")}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Fixed for life — from your date of birth ({activePerson.dob}).
              </p>
              <pre className="mt-4 rounded-lg bg-slate-950 p-4 text-sm text-slate-200">
{`3  1  ·
·  ·  ·
·  2  8  ·`}
              </pre>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="font-bold text-amber-400">{t("currentCycleGrid")}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Your birth grid plus today&apos;s date, added in.
              </p>
              <pre className="mt-4 rounded-lg bg-slate-950 p-4 text-sm text-slate-200">
{`3  1  ·
·  7  ·
2  8  8  ·`}
              </pre>
            </div>
          </div>
        </section>

        {/* Birth Grid Interpretation */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-white">Birth Grid Interpretation</h2>
          <p className="mt-1 text-sm text-slate-400">
            Your Birth Grid Personality Analysis, one number at a time.
          </p>

          <div className="mt-4 space-y-4">
            {NUMBER_INTERPRETATIONS.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <h3 className="text-lg font-bold text-amber-400">{item.title}</h3>
                <p className="mt-1 italic text-sm text-slate-300">&ldquo;{item.quote}&rdquo;</p>

                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li>
                    <strong className="text-white">- Personality:</strong> {item.personality}
                  </li>
                  <li>
                    <strong className="text-white">- Strength:</strong> {item.strength}
                  </li>
                  <li>
                    <strong className="text-white">- Challenge:</strong> {item.challenge}
                  </li>
                  <li>
                    <strong className="text-white">- Practical Impact:</strong> {item.impact}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5-Credit Unlock Section */}
        <section className="mt-8 rounded-xl border border-amber-500/40 bg-slate-900/80 p-6">
          <h2 className="text-lg font-bold text-amber-400">
            🔒 Unlock the full Mahadasha &amp; Antardasha details
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            The current Mahadasha, Antardasha and the Safe Action Dates stay free to see. To read
            the detailed explanation of both periods and the Tactical Period Breakdown, spend 5
            credits. You pay once for this report - after that it stays open.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleUnlockDasha}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-95"
            >
              {unlockedDasha ? "✓ Full Details Unlocked" : "Unlock Full Details — 5 Credits"}
            </button>
            <span className="text-sm text-slate-300">
              Your balance: {credits} {t("credits")}
            </span>
          </div>

          <ul className="mt-5 space-y-1.5 text-sm text-slate-300">
            {LOCKED_SECTIONS.map((sec) => (
              <li key={sec}>
                - <strong>{sec}:</strong>{" "}
                {unlockedDasha
                  ? "Unlocked view ready — live values load automatically when connected to backend session."
                  : "Locked (included in 5-credit unlock)"}
              </li>
            ))}
          </ul>
        </section>

        {/* Wide Assistant Trigger */}
        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="text-lg font-bold text-white">💬 {t("askAnything")}</h2>
          <p className="mt-1 text-sm text-slate-400">
            Open the assistant here to ask questions about your chart.
          </p>
          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="mt-3 rounded-lg border border-amber-500/50 px-4 py-2 text-sm font-medium text-amber-300 hover:bg-amber-500/10"
          >
            Open the assistant
          </button>
        </section>

        {/* Experience Rating Box */}
        {showFeedback && (
          <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white">How was this experience?</h3>
              <button
                type="button"
                onClick={() => setShowFeedback(false)}
                className="text-sm text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl ${
                    star <= rating ? "text-amber-400" : "text-slate-600"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="mt-2 text-xs text-amber-300">
                Thanks! You rated this experience {rating} out of 5 stars.
              </p>
            )}
          </section>
        )}
      </main>

      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}