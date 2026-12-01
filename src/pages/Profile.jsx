import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AssistantDrawer from "../components/AssistantDrawer";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";

const INITIAL_FAMILY = [
  {
    id: "guest-user",
    name: "Guest User",
    relation: "Self",
    dob: "01-01-2000",
    place: "Mumbai, Maharashtra, India",
  },
];

export default function Profile() {
  const {
    credits,
    activePerson,
    setActivePerson,
    logout,
    language,
    setLanguage,
    t,
  } = useApp();
  const navigate = useNavigate();

  const [category, setCategory] = useState("Premium Client");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(activePerson.name || "");
  const [editDob, setEditDob] = useState(activePerson.dob || "");
  const [editPlace, setEditPlace] = useState(activePerson.place || "");

  const [familyList, setFamilyList] = useState(() => {
    try {
      const saved = localStorage.getItem("occultsaarthi_family");
      return saved ? JSON.parse(saved) : INITIAL_FAMILY;
    } catch {
      return INITIAL_FAMILY;
    }
  });

  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRelation, setNewMemberRelation] = useState("Family");
  const [newMemberDob, setNewMemberDob] = useState("");
  const [newMemberPlace, setNewMemberPlace] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    setEditName(activePerson.name || "");
    setEditDob(activePerson.dob || "");
    setEditPlace(activePerson.place || "");
  }, [activePerson]);

  useEffect(() => {
    localStorage.setItem("occultsaarthi_family", JSON.stringify(familyList));
  }, [familyList]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) return;
    const updated = {
      ...activePerson,
      name: editName.trim(),
      dob: editDob.trim() || activePerson.dob,
      place: editPlace.trim() || activePerson.place,
    };
    setActivePerson(updated);
    localStorage.setItem("occultsaarthi_user", JSON.stringify(updated));
    setIsEditing(false);
  };

  const handleAddFamilyMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberDob.trim()) {
      alert("Please enter member name and date of birth.");
      return;
    }
    const id = `${newMemberName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const member = {
      id,
      name: newMemberName.trim(),
      relation: newMemberRelation.trim() || "Family",
      dob: newMemberDob.trim(),
      place: newMemberPlace.trim() || "India",
    };
    setFamilyList((prev) => [...prev, member]);
    setNewMemberName("");
    setNewMemberDob("");
    setNewMemberPlace("");
  };

  const handleSelectChart = (person) => {
    const switched = {
      ...activePerson,
      id: person.id,
      name: person.name,
      dob: person.dob,
      place: person.place,
    };
    setActivePerson(switched);
    localStorage.setItem("occultsaarthi_user", JSON.stringify(switched));
    navigate(`/analysis/${person.id}`);
  };

  const handleRemoveMember = (id) => {
    setFamilyList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-12">
        {/* Left Account Sidebar */}
        <aside className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-4 lg:col-span-3 h-fit">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Account
          </p>
          <Link
            to="/profile"
            className="block rounded-lg bg-amber-500/15 px-3 py-2 text-sm font-semibold text-amber-300"
          >
            👤 {t("myProfile")}
          </Link>
          <Link
            to="/reports"
            className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            📄 {t("reportsAndCredits")}
          </Link>
          <Link
            to="/notifications"
            className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            🔔 {t("notifications")}
          </Link>
          <Link
            to="/settings"
            className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            ⚙️ {t("settings")}
          </Link>
          <Link
            to="/support"
            className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            🛟 {t("support")}
          </Link>

          <div className="pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-left text-sm font-medium text-rose-300 hover:bg-rose-500/20"
            >
              🚪 {t("logout")}
            </button>
          </div>
        </aside>

        {/* Main Profile Content */}
        <div className="space-y-6 lg:col-span-9">
          {/* Identity & Preferences Card */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-xl font-bold text-slate-950">
                  {activePerson.name?.charAt(0)?.toUpperCase() || "G"}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{activePerson.name}</h1>
                  <p className="text-sm text-amber-300">{activePerson.email}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Born {activePerson.dob} · {activePerson.place}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="rounded-lg border border-slate-700 px-3.5 py-1.5 text-sm font-medium hover:border-amber-400"
              >
                {isEditing ? "Cancel" : `✏️ ${t("editProfile")}`}
              </button>
            </div>

            {isEditing && (
              <form
                onSubmit={handleSaveProfile}
                className="mt-5 grid gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:grid-cols-3"
              >
                <div>
                  <label className="block text-xs text-slate-400">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400">Date of Birth (dd-mm-yyyy)</label>
                  <input
                    type="text"
                    value={editDob}
                    onChange={(e) => setEditDob(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400">Birth Place</label>
                  <input
                    type="text"
                    value={editPlace}
                    onChange={(e) => setEditPlace(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* Language & Category Controls */}
            <div className="mt-6 grid gap-4 border-t border-slate-800 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-slate-400">{t("preferredLanguage")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["English", "हिन्दी", "मराठी"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        language === lang
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">{t("accountCategory")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Premium Client", "Standard Client"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        category === cat
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Plan & Credits Summary */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">Plan 4 — All Access</h2>
                <p className="text-sm text-slate-400">
                  {t("credits")}: <strong className="text-amber-400">{credits}</strong>
                </p>
              </div>
              <Link
                to="/reports"
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950"
              >
                {t("reportsAndCredits")}
              </Link>
            </div>
          </section>

          {/* Family & Relationships */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-bold text-white">{t("familyAndRelationships")}</h2>
            <p className="mt-1 text-xs text-slate-400">
              Switch between family charts or add a new birth profile.
            </p>

            <div className="mt-4 space-y-2.5">
              {familyList.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {member.name}{" "}
                      <span className="ml-1 rounded bg-slate-800 px-2 py-0.5 text-xs text-amber-300">
                        {member.relation}
                      </span>
                    </p>
                    <p className="text-xs text-slate-400">
                      DOB: {member.dob} · {member.place}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectChart(member)}
                      className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                    >
                      {t("openChart")}
                    </button>
                    {member.id !== "guest-user" && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:border-rose-400"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddFamilyMember} className="mt-5 grid gap-3 sm:grid-cols-4">
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Member Name"
                className="rounded-lg border border-slate-700 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={newMemberRelation}
                onChange={(e) => setNewMemberRelation(e.target.value)}
                placeholder="Relation"
                className="rounded-lg border border-slate-700 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={newMemberDob}
                onChange={(e) => setNewMemberDob(e.target.value)}
                placeholder="DOB (dd-mm-yyyy)"
                className="rounded-lg border border-slate-700 px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMemberPlace}
                  onChange={(e) => setNewMemberPlace(e.target.value)}
                  placeholder="Birth Place"
                  className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950"
                >
                  + Add
                </button>
              </div>
            </form>
          </section>

          {/* Change History */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
            >
              <h2 className="text-lg font-bold text-white">Change History</h2>
              <span className="text-xs text-amber-400">
                {showHistory ? "Hide ▲" : "Show ▼"}
              </span>
            </button>

            {showHistory && (
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li>• Active account email: {activePerson.email}</li>
                <li>• Active chart profile: {activePerson.name} ({activePerson.dob})</li>
                <li>• Language: {language}</li>
              </ul>
            )}
          </section>
        </div>
      </main>

      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}