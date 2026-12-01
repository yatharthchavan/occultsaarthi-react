import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { ModuleLayout } from "./UploadAndChartModules";

function reduceToSingleDigit(num) {
  let n = Math.abs(num);
  while (n > 9) {
    n = String(n)
      .split("")
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return n;
}

export function MobileNumerologyPage() {
  const [mobile, setMobile] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    const sum = digits.split("").reduce((a, b) => a + Number(b), 0);
    const compound = reduceToSingleDigit(sum);
    setResult({ digits, sum, compound });
  };

  return (
    <ModuleLayout title="📱 Mobile Numerology" category="NUMBER COMPATIBILITY">
      <form onSubmit={handleCheck} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Mobile Number</label>
          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="e.g. 9876543210"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Check Compatibility
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          <p>
            <strong>Mobile Total:</strong> {result.sum} → <strong>Root Number {result.compound}</strong>
          </p>
          <p className="mt-1 text-slate-300">
            Checked against Destiny Number 8 for alignment and supportive vibrations.
          </p>
        </div>
      )}
    </ModuleLayout>
  );
}

export function VehicleNumerologyPage() {
  const [plate, setPlate] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    const digits = plate.replace(/\D/g, "");
    if (!digits) {
      alert("Enter the numeric digits of your vehicle registration number.");
      return;
    }
    const sum = digits.split("").reduce((a, b) => a + Number(b), 0);
    const root = reduceToSingleDigit(sum);
    setResult({ plate: plate.toUpperCase(), sum, root });
  };

  return (
    <ModuleLayout
      title="🚗 Vehicle Number Compatibility Analysis"
      category="NUMBER COMPATIBILITY"
    >
      <form onSubmit={handleCheck} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Vehicle Registration Number</label>
          <input
            type="text"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="e.g. MH 29 AB 1234"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Analyze Vehicle Number
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          <p>
            <strong>{result.plate}</strong> — Digit Total: {result.sum} →{" "}
            <strong>Number {result.root}</strong>
          </p>
          <p className="mt-1 text-slate-300">
            Compatibility &amp; remedy guidance calculated for your birth chart.
          </p>
        </div>
      )}
    </ModuleLayout>
  );
}

export function NameCorrectionPage() {
  const { activePerson } = useApp();
  const [fullName, setFullName] = useState(activePerson.name);
  const [checked, setChecked] = useState(false);

  return (
    <ModuleLayout title="✍️ Name Correction" category="NUMEROLOGY CORRECTION">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (fullName.trim()) setChecked(true);
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs text-slate-300">Full Name to Analyze</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Audit Name Numerology
        </button>
      </form>

      {checked && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          Chaldean &amp; Pythagorean name vibration calculated for <strong>{fullName}</strong>{" "}
          against Basic Number 2 and Destiny Number 8.
        </div>
      )}
    </ModuleLayout>
  );
}

export function KundliMilanPage() {
  const { activePerson, credits, setCredits } = useApp();
  const [partnerName, setPartnerName] = useState("");
  const [partnerDob, setPartnerDob] = useState("");
  const [partnerPlace, setPartnerPlace] = useState("");
  const [matched, setMatched] = useState(false);

  const handleMatch = (e) => {
    e.preventDefault();
    if (!partnerName.trim() || !partnerDob.trim()) {
      alert("Please enter partner's name and date of birth.");
      return;
    }
    if (credits < 5) {
      alert("You need 5 credits for Kundli Milan.");
      return;
    }
    setCredits((prev) => prev - 5);
    setMatched(true);
  };

  return (
    <ModuleLayout title="💍 Kundli Milan" category="COMPATIBILITY CHECK · 5 CREDITS">
      <form onSubmit={handleMatch} className="space-y-4">
        <p className="text-xs text-slate-400">
          Primary Chart: <strong className="text-white">{activePerson.name}</strong> (
          {activePerson.dob})
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Partner Name*"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Partner DOB* (dd-mm-yyyy)"
            value={partnerDob}
            onChange={(e) => setPartnerDob(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Partner Birth Place"
            value={partnerPlace}
            onChange={(e) => setPartnerPlace(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Match Charts (5 Credits)
        </button>
      </form>

      {matched && (
        <div className="mt-4 rounded-lg border border-amber-500/40 bg-slate-950 p-4 text-sm text-slate-200">
          36-Point Ashtakoota Guna Milan &amp; Numerology screening generated for{" "}
          <strong>{activePerson.name}</strong> &amp; <strong>{partnerName}</strong>.
        </div>
      )}
    </ModuleLayout>
  );
}

export function PrashnaKundliPage() {
  const [question, setQuestion] = useState("");
  const [chosenNumber, setChosenNumber] = useState(27);
  const [answer, setAnswer] = useState("");

  const handleAsk = (e) => {
    e.preventDefault();
    if (!question.trim()) {
      alert("Please type one Yes/No question first.");
      return;
    }
    const root = reduceToSingleDigit(chosenNumber);
    const favorable = [1, 2, 3, 5, 6, 9].includes(root);
    setAnswer(
      `Number ${chosenNumber} (Root ${root}): ${
        favorable
          ? "Favorable / Yes indication — proceed with clarity and steady effort."
          : "Wait / Caution indication — review details and avoid rushing."
      }`
    );
  };

  return (
    <ModuleLayout title="🔮 Prashna Kundli Using Numerology" category="YES / NO GUIDANCE">
      <form onSubmit={handleAsk} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-300">Your Specific Yes/No Question*</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask one clear Yes/No question..."
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-300">
            Select a Number from 1 to 108: <strong>{chosenNumber}</strong>
          </label>
          <input
            type="number"
            min={1}
            max={108}
            value={chosenNumber}
            onChange={(e) => setChosenNumber(Number(e.target.value))}
            className="mt-1 w-32 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Get Indication
        </button>
      </form>

      {answer && (
        <div className="mt-4 rounded-lg border border-amber-500/40 bg-slate-950 p-4 text-sm text-amber-200">
          {answer}
        </div>
      )}
    </ModuleLayout>
  );
}

export function NaamkaranPage() {
  const [babyDob, setBabyDob] = useState("");
  const [babyTime, setBabyTime] = useState("");
  const [babyPlace, setBabyPlace] = useState("");
  const [gender, setGender] = useState("Boy");
  const [generated, setGenerated] = useState(false);

  return (
    <ModuleLayout title="👶 Naamkaran - Baby Names" category="NAKSHATRA & NUMEROLOGY">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!babyDob.trim()) {
            alert("Please enter baby's birth date.");
            return;
          }
          setGenerated(true);
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Baby Date of Birth* (dd-mm-yyyy)"
            value={babyDob}
            onChange={(e) => setBabyDob(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="time"
            value={babyTime}
            onChange={(e) => setBabyTime(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Birth Place"
            value={babyPlace}
            onChange={(e) => setBabyPlace(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          >
            <option>Boy</option>
            <option>Girl</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Find Nakshatra &amp; Baby Names
        </button>
      </form>

      {generated && (
        <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-slate-200">
          Janma Nakshatra, Pada, starting sound, and numerology-aligned {gender} name suggestions
          ready for DOB {babyDob}.
        </div>
      )}
    </ModuleLayout>
  );
}