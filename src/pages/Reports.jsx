import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";

const SKILLS = ["Numerology", "Astrology", "Vedic Cards", "Palmistry", "Vastu"];

const DECADE_BUCKETS = [
  { range: "2001–2010", count: "7 reports", current: false },
  { range: "2011–2020", count: "10 reports", current: true },
  { range: "2021–2030", count: "10 reports", current: false },
  { range: "2031–2040", count: "10 reports", current: false },
  { range: "2041–2050", count: "10 reports", current: false },
  { range: "2051–2060", count: "10 reports", current: false },
  { range: "2061–2070", count: "10 reports", current: false },
  { range: "2071–2080", count: "10 reports", current: false },
  { range: "2081–2090", count: "4 reports", current: false },
];

export default function Reports() {
  const { activePerson, credits, setCredits } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Consultant profile state
  const [consultant, setConsultant] = useState({
    name: "",
    designation: "",
    mobile: "",
    whatsapp: "",
    email: "",
    photoName: "",
    logoName: "",
    signatureName: "",
    skills: ["Numerology"],
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Custom client report state
  const [client, setClient] = useState({
    name: "",
    dob: "",
    mobile: "",
    email: "",
  });
  const [generatedClientReport, setGeneratedClientReport] = useState(null);

  const toggleSkill = (skill) => {
    setConsultant((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!consultant.name.trim()) {
      alert("Please enter Consultant Name.");
      return;
    }
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleGenerateClientReport = (e) => {
    e.preventDefault();
    if (!client.name.trim() || !client.dob.trim()) {
      alert("Please enter Client Name and Date of Birth.");
      return;
    }
    setGeneratedClientReport({ ...client });
  };

  const handleDownloadFullPdf = () => {
    if (credits < 15) {
      alert("You need at least 15 credits to download the Full Report PDF.");
      return;
    }
    setCredits((prev) => prev - 15);
    alert("15 credits deducted. Full Report PDF download triggered!");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={`/analysis/${activePerson.id}`}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-amber-400"
            >
              ← Back
            </Link>
            <div>
              <h1 className="text-xl font-bold text-amber-400">📄 Reports</h1>
              <p className="text-xs text-slate-400">
                Your Numerology Reports — Every year-wise report from your numerology chart, ready
                to view or download.
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm hover:border-amber-400"
          >
            ← Back to My Records
          </Link>
        </div>

        {/* Report Prepared By (Consultant Branding) */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-slate-800 bg-slate-900/70 p-6"
        >
          <h2 className="text-lg font-bold text-amber-400">✦ Report Prepared By</h2>
          <p className="mt-1 text-xs text-slate-400">
            Your consultant profile — shown on every report, applied automatically going forward.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-slate-300">👤 Consultant Name*</label>
              <input
                type="text"
                value={consultant.name}
                onChange={(e) => setConsultant({ ...consultant, name: e.target.value })}
                placeholder="Enter consultant name"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300">🎓 Designation</label>
              <input
                type="text"
                value={consultant.designation}
                onChange={(e) => setConsultant({ ...consultant, designation: e.target.value })}
                placeholder="e.g. Chief Astrologer, Numerologist"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          {/* File Uploads */}
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="cursor-pointer rounded-lg border border-dashed border-slate-700 bg-slate-950 p-3 text-center text-xs hover:border-amber-400">
              <span className="block font-semibold text-slate-200">👤 Your Photograph</span>
              <span className="mt-1 block text-amber-400">
                {consultant.photoName || "Upload"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setConsultant({
                    ...consultant,
                    photoName: e.target.files?.[0]?.name || "",
                  })
                }
              />
            </label>

            <label className="cursor-pointer rounded-lg border border-dashed border-slate-700 bg-slate-950 p-3 text-center text-xs hover:border-amber-400">
              <span className="block font-semibold text-slate-200">🖼️ Brand / Company Logo</span>
              <span className="mt-1 block text-amber-400">
                {consultant.logoName || "Upload"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setConsultant({
                    ...consultant,
                    logoName: e.target.files?.[0]?.name || "",
                  })
                }
              />
            </label>

            <label className="cursor-pointer rounded-lg border border-dashed border-slate-700 bg-slate-950 p-3 text-center text-xs hover:border-amber-400">
              <span className="block font-semibold text-slate-200">✍️ Signature</span>
              <span className="mt-1 block text-amber-400">
                {consultant.signatureName || "Upload"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setConsultant({
                    ...consultant,
                    signatureName: e.target.files?.[0]?.name || "",
                  })
                }
              />
            </label>
          </div>

          {/* Skills & Expertise */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-300">Skills &amp; Expertise</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILLS.map((skill) => {
                const selected = consultant.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      selected
                        ? "bg-amber-500 text-slate-950"
                        : "border border-slate-700 bg-slate-950 text-slate-300"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs text-slate-300">📱 Mobile number</label>
              <input
                type="text"
                value={consultant.mobile}
                onChange={(e) => setConsultant({ ...consultant, mobile: e.target.value })}
                placeholder="Mobile number"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300">
                💬 WhatsApp Number (Optional)
              </label>
              <input
                type="text"
                value={consultant.whatsapp}
                onChange={(e) => setConsultant({ ...consultant, whatsapp: e.target.value })}
                placeholder="WhatsApp number"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300">✉️ Email Address</label>
              <input
                type="email"
                value={consultant.email}
                onChange={(e) => setConsultant({ ...consultant, email: e.target.value })}
                placeholder="Email address"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              Save Profile
            </button>
            {profileSaved && (
              <span className="text-xs text-emerald-400">✓ Consultant profile saved!</span>
            )}
          </div>
        </form>

        {/* Client Information Generator */}
        <form
          onSubmit={handleGenerateClientReport}
          className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6"
        >
          <h2 className="text-lg font-bold text-white">📋 Client Information</h2>
          <p className="mt-1 text-xs text-slate-400">
            Enter any name and date of birth — the report is generated entirely from these details,
            not your own account profile.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-slate-300">👤 Client Name*</label>
              <input
                type="text"
                value={client.name}
                onChange={(e) => setClient({ ...client, name: e.target.value })}
                placeholder="Client Name"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300">🎂 Date of birth* (dd-mm-yyyy)</label>
              <input
                type="text"
                value={client.dob}
                onChange={(e) => setClient({ ...client, dob: e.target.value })}
                placeholder="dd-mm-yyyy"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300">
                📱 Mobile number (Optional, with country code)
              </label>
              <input
                type="text"
                value={client.mobile}
                onChange={(e) => setClient({ ...client, mobile: e.target.value })}
                placeholder="+91..."
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300">✉️ Email Address (Optional)</label>
              <input
                type="email"
                value={client.email}
                onChange={(e) => setClient({ ...client, email: e.target.value })}
                placeholder="client@example.com"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            Generate Report
          </button>

          {generatedClientReport && (
            <div className="mt-4 rounded-lg border border-amber-500/40 bg-slate-950 p-3 text-sm text-slate-200">
              Generated custom report preview for{" "}
              <strong>{generatedClientReport.name}</strong> (DOB: {generatedClientReport.dob}).
            </div>
          )}
        </form>

        {/* Full Report PDF Banner */}
        <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/40 bg-slate-900/80 p-5">
          <div>
            <h2 className="text-lg font-bold text-white">Full Report</h2>
            <p className="text-xs text-slate-400">
              Everything in this report, as a single PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadFullPdf}
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            Download Full Report PDF · 15 Credits
          </button>
        </section>

        {/* Decade Buckets */}
        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {DECADE_BUCKETS.map((bucket) => (
            <div
              key={bucket.range}
              className={`rounded-xl border p-4 ${
                bucket.current
                  ? "border-amber-500/60 bg-slate-900"
                  : "border-slate-800 bg-slate-900/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">{bucket.range}</h3>
                {bucket.current && (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs text-amber-300">
                    Includes Current Year
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-400">{bucket.count}</p>
            </div>
          ))}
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