import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function AuthPage() {
  const { login, register, toggleTheme } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Login fields
  const [loginEmail, setLoginEmail] = useState("yatharthchavan12@gmail.com");
  const [loginPassword, setLoginPassword] = useState("");

  // Registration fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regDob, setRegDob] = useState("");
  const [regPlace, setRegPlace] = useState("");

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg("");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    const res = await login({ email: loginEmail, password: loginPassword });
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    navigate(`/analysis/${res.user.id}`);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    const res = await register({
      name: regName,
      email: regEmail,
      password: regPassword,
      dob: regDob,
      place: regPlace,
    });
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    navigate(`/analysis/${res.user.id}`);
  };

  const handleOAuthSignIn = async (provider) => {
    setErrorMsg("");
    setLoading(true);
    const res = await login({ oauthProvider: provider });
    setLoading(false);
    if (res.ok) {
      navigate(`/analysis/${res.user.id}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between px-4 py-8">
      {/* Top Minimal Header */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <span className="text-xl font-bold text-amber-400">✦ OccultSaarthi</span>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg border border-slate-700 px-3 py-1 text-xs hover:border-amber-400"
          title="Switch Theme"
        >
          🌙 Theme
        </button>
      </div>

      {/* Center Auth Card */}
      <div className="mx-auto my-8 w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          Numerology &amp; Vedic Intelligence
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white">
          {mode === "login" ? "Welcome Back" : "Create Your Chart Account"}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          {mode === "login"
            ? "Sign in with your email and password to open your chart."
            : "Register with your birth details and a secure password (min 6 characters)."}
        </p>

        {/* Mode Switcher Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              mode === "login" ? "bg-amber-500 text-slate-950" : "text-slate-300"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              mode === "register" ? "bg-amber-500 text-slate-950" : "text-slate-300"
            }`}
          >
            Register
          </button>
        </div>

        {/* Error Alert Banner */}
        {errorMsg && (
          <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Google Sign-In Button */}
        <button
          type="button"
          onClick={() => handleOAuthSignIn("google")}
          disabled={loading}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-sm font-semibold text-white hover:border-amber-400"
        >
          <span>G</span>
          <span>Continue with Google</span>
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
          <div className="h-px flex-1 bg-slate-800" />
          <span>OR WITH EMAIL &amp; PASSWORD</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        {mode === "login" ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-slate-950"
            >
              {loading ? "Verifying..." : "Sign In →"}
            </button>

            <button
              type="button"
              onClick={() => handleOAuthSignIn("passkey")}
              className="w-full rounded-xl border border-slate-700 py-2 text-xs text-slate-300 hover:border-amber-400"
            >
              👆 Sign in with Device Fingerprint / Passkey
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-300">Full Name*</label>
              <input
                type="text"
                required
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="e.g. Yatharth Chavan"
                className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Email Address*</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Date of Birth* (dd-mm-yyyy)
                </label>
                <input
                  type="text"
                  required
                  value={regDob}
                  onChange={(e) => setRegDob(e.target.value)}
                  placeholder="02-01-2003"
                  className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Birth Place</label>
                <input
                  type="text"
                  value={regPlace}
                  onChange={(e) => setRegPlace(e.target.value)}
                  placeholder="City, State, India"
                  className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Create Password* (min 6 chars)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="Create a secure password"
                className="mt-1 w-full rounded-xl border border-slate-700 px-3.5 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-slate-950"
            >
              {loading ? "Creating account..." : "Create Account & Open Chart →"}
            </button>
          </form>
        )}
      </div>

      <p className="text-center text-xs text-slate-500">
        OccultSaarthi · Protected session &amp; instant birth grid generation
      </p>
    </div>
  );
}