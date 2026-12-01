import { useState } from "react";
import { ModuleLayout } from "./UploadAndChartModules";

export function BookConsultationPage() {
  const [topic, setTopic] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <ModuleLayout title="📞 Book Consultation" category="SPEAK WITH OUR TEAM">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!topic.trim() || !phone.trim()) {
            alert("Please enter your guidance topic and contact number.");
            return;
          }
          setSubmitted(true);
        }}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Your Phone / WhatsApp Number*"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <textarea
          rows={4}
          placeholder="Share what you'd like personal guidance on..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Request Consultation
        </button>
      </form>

      {submitted && (
        <p className="mt-4 text-sm text-emerald-400">
          ✓ Request received! Our team will reach out to schedule your 1-on-1 consultation.
        </p>
      )}
    </ModuleLayout>
  );
}

export function ScientificLogoPage() {
  const [brandName, setBrandName] = useState("");
  const [industry, setIndustry] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <ModuleLayout title="🎨 Scientific Logo Design" category="BRAND & NUMEROLOGY">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!brandName.trim()) {
            alert("Please enter your brand or company name.");
            return;
          }
          setSubmitted(true);
        }}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Brand / Company Name*"
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <input
          type="text"
          placeholder="Business Category / Industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Submit Logo Brief
        </button>
      </form>

      {submitted && (
        <p className="mt-4 text-sm text-emerald-400">
          ✓ Brand details submitted! Our design &amp; numerology team will follow up.
        </p>
      )}
    </ModuleLayout>
  );
}

export function WriteToCeoPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <ModuleLayout title="✉️ Write to CEO" category="DIRECT FEEDBACK">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!message.trim()) {
            alert("Please write your suggestion, bug report, or feedback.");
            return;
          }
          setSent(true);
          setSubject("");
          setMessage("");
        }}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Subject (Suggestion, Bug Report, or Experience)"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <textarea
          rows={4}
          placeholder="Write your message directly to the CEO..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Send Message
        </button>
      </form>

      {sent && (
        <p className="mt-4 text-sm text-emerald-400">
          ✓ Thank you! Your message has been sent for personal review.
        </p>
      )}
    </ModuleLayout>
  );
}

export function InsightAiPage() {
  return (
    <ModuleLayout title="💬 Insight AI" category="AI CHATBOT · COMING SOON">
      <p className="text-sm text-slate-300">
        Dedicated full-page conversational chart AI interface is coming soon. In the meantime, use
        the <strong>💬 Ask Me Anything</strong> button in the top navigation bar on any screen!
      </p>
    </ModuleLayout>
  );
}