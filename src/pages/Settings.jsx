import { useState } from "react";
import { Link } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import { useApp } from "../context/AppContext";
import { DISCIPLINES } from "../data/disciplines";

const THEMES = [
  "Premium Dark",
  "Elegant Light",
  "Royal Purple",
  "Midnight Blue",
  "Gold & Black",
  "Rose Gold",
  "Ivory & Sage",
  "Pearl Blue",
];

const FONT_SIZES = [
  { key: "small", label: "Small" },
  { key: "medium", label: "Medium" },
  { key: "large", label: "Large" },
  { key: "xl", label: "Extra Large (XL)" },
];

export default function Settings() {
  const { activePerson, theme, setTheme, fontSize, setFontSize } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

  const [selectedThemeLabel, setSelectedThemeLabel] = useState(
    theme === "light" ? "Elegant Light" : "Premium Dark"
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [deviceName, setDeviceName] = useState("");
  const [devices, setDevices] = useState([]);
  const [moduleOrder, setModuleOrder] = useState(() =>
    DISCIPLINES.map((d) => ({ id: d.id, title: d.title, icon: d.icon }))
  );
  const [orderSaved, setOrderSaved] = useState(false);

  const handleSelectTheme = (label) => {
    setSelectedThemeLabel(label);
    const key = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    setTheme(key);
  };

  const handleAddDevice = (e) => {
    e.preventDefault();
    const label =
      deviceName.trim() || `Device ${devices.length + 1} (${navigator.platform || "Browser"})`;
    setDevices((prev) => [
      ...prev,
      { id: Date.now(), name: label, addedAt: new Date().toLocaleDateString() },
    ]);
    setDeviceName("");
  };

  const handleRemoveDevice = (id) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  const moveModule = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= moduleOrder.length) return;
    const copy = [...moduleOrder];
    const [picked] = copy.splice(index, 1);
    copy.splice(target, 0, picked);
    setModuleOrder(copy);
  };

  const handleSaveOrder = () => {
    localStorage.setItem(
      "occultsaarthi_module_order",
      JSON.stringify(moduleOrder.map((m) => m.id))
    );
    setOrderSaved(true);
    setTimeout(() => setOrderSaved(false), 2500);
  };

  const sampleTextClass =
    fontSize === "small"
      ? "text-xs"
      : fontSize === "large"
        ? "text-base"
        : fontSize === "xl"
          ? "text-lg"
          : "text-sm";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNavbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex items-center gap-3">
          <Link
            to={`/analysis/${activePerson.id}`}
            className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-amber-400"
          >
            ← Back
          </Link>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">Account</p>
            <h1 className="text-xl font-bold text-amber-400">Settings</h1>
          </div>
        </div>

        {/* Appearance: 8 Themes */}
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Appearance</h2>
          <p className="mt-1 text-xs text-slate-400">
            Switch between dark and a soft creamy light theme.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {THEMES.map((t) => {
              const active = selectedThemeLabel === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleSelectTheme(t)}
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm ${
                    active
                      ? "border-amber-400 bg-amber-500/15 font-semibold text-amber-300"
                      : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <span>🌙 {t}</span>
                  {active && <span>✓</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* Font Size */}
        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Font size</h2>
          <p className="mt-1 text-xs text-slate-400">
            Choose how large the text is across the app. It is saved on your account and works on
            every device.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            {FONT_SIZES.map((f) => {
              const active = fontSize === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFontSize(f.key)}
                  className={`rounded-lg border p-3 text-left ${
                    active
                      ? "border-amber-400 bg-amber-500/15 text-amber-300"
                      : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <span className="block text-base font-bold">Aa</span>
                  <span className="mt-1 block text-xs">
                    {f.label} {active ? "✓" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <p className={`mt-4 rounded-lg border border-slate-800 bg-slate-950 p-3 text-slate-200 ${sampleTextClass}`}>
            Sample text: this is how the writing will look in the app.
          </p>
        </section>

        {/* Notifications Toggle */}
        <section className="mt-6 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <div>
            <h2 className="text-lg font-bold text-white">Notifications</h2>
            <p className="mt-1 text-xs text-slate-400">
              Turn on/off notifications about your reports and account.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNotificationsEnabled((prev) => !prev)}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
              notificationsEnabled
                ? "border-amber-400 bg-amber-500/20 text-amber-300"
                : "border-slate-700 bg-slate-950 text-slate-400"
            }`}
          >
            {notificationsEnabled ? "✓ Enabled" : "Off"}
          </button>
        </section>

        {/* Fingerprint Sign-In */}
        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Fingerprint sign-in</h2>
          <p className="mt-1 text-xs text-slate-400">
            Sign in with the fingerprint, face or screen lock of your device. Your password (or
            Google) keeps working. Every device is listed below and can be removed at any time.
          </p>

          {devices.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">
              No device has fingerprint sign-in yet.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {devices.map((dev) => (
                <li
                  key={dev.id}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm"
                >
                  <span>
                    {dev.name} <span className="text-xs text-slate-400">({dev.addedAt})</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDevice(dev.id)}
                    className="text-xs text-red-400 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleAddDevice} className="mt-4 flex flex-wrap gap-3">
            <input
              type="text"
              value={deviceName}
              onChange={(e) => setDeviceName(e.target.value)}
              placeholder="Name for this device (optional)"
              className="flex-1 min-w-[220px] rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <button
              type="submit"
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              Add this device
            </button>
          </form>
        </section>

        {/* Module Order */}
        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white">Module Order</h2>
              <p className="mt-1 text-xs text-slate-400">
                Reorder your dashboard modules however you like. Drag and drop, or use the arrow
                buttons.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveOrder}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              Save Order
            </button>
          </div>

          {orderSaved && (
            <p className="mt-2 text-xs text-emerald-400">✓ Module order saved!</p>
          )}

          <div className="mt-4 space-y-2">
            {moduleOrder.map((mod, idx) => (
              <div
                key={mod.id}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm"
              >
                <span>
                  {idx + 1}. {mod.icon} {mod.title}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveModule(idx, -1)}
                    className="rounded border border-slate-700 px-2 py-0.5 text-xs hover:border-amber-400"
                    title="Move up"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveModule(idx, 1)}
                    className="rounded border border-slate-700 px-2 py-0.5 text-xs hover:border-amber-400"
                    title="Move down"
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>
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