import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "../data/translations";
import { OccultApi } from "../services/api";

const AppContext = createContext(null);

const DEFAULT_PERSON = {
  id: "guest-user",
  name: "Guest User",
  email: "guest@occultsaarthi.com",
  dob: "01-01-2000",
  place: "Mumbai, Maharashtra, India",
};

const DEFAULT_ACCOUNTS = [
  {
    ...DEFAULT_PERSON,
    password: "password123",
  },
  {
    id: "yatharth-chavan",
    name: "Yatharth Chavan",
    email: "yatharthchavan12@gmail.com",
    dob: "02-01-2003",
    place: "Pusad, Maharashtra, India",
    password: "password123",
  },
];

function getStoredAccounts() {
  try {
    const raw = localStorage.getItem("occultsaarthi_accounts");
    if (!raw) {
      localStorage.setItem("occultsaarthi_accounts", JSON.stringify(DEFAULT_ACCOUNTS));
      return DEFAULT_ACCOUNTS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

export function AppProvider({ children }) {
  // Always requires explicit sign-in unless previously authenticated in this browser
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("occultsaarthi_auth") === "true";
  });
  const [credits, setCredits] = useState(20);
  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("occultsaarthi_lang") || "English";
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("occultsaarthi_theme") || "premium-dark";
  });
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem("occultsaarthi_fontsize") || "medium";
  });
  const [activePerson, setActivePerson] = useState(() => {
    try {
      const saved = localStorage.getItem("occultsaarthi_user");
      return saved ? JSON.parse(saved) : DEFAULT_PERSON;
    } catch {
      return DEFAULT_PERSON;
    }
  });
  const [apiStatus, setApiStatus] = useState("idle");

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;

    async function loadInitialData() {
      setApiStatus("loading");
      const currentUser = activePerson;

      const meData = await OccultApi.getMe({
        credits: 20,
        activePerson: currentUser,
      });

      const unreadData = await OccultApi.getUnreadCount({
        unreadCount: 2,
      });

      if (!active) return;

      if (typeof meData?.credits === "number") {
        setCredits(meData.credits);
      }

      if (
        meData?.activePerson?.email &&
        currentUser?.email &&
        meData.activePerson.email.toLowerCase() === currentUser.email.toLowerCase()
      ) {
        setActivePerson(meData.activePerson);
        localStorage.setItem("occultsaarthi_user", JSON.stringify(meData.activePerson));
      }

      const nextUnread =
        typeof unreadData?.unreadCount === "number"
          ? unreadData.unreadCount
          : typeof unreadData?.unread_count === "number"
            ? unreadData.unread_count
            : typeof unreadData?.count === "number"
              ? unreadData.count
              : null;

      if (typeof nextUnread === "number") {
        setUnreadNotifications(nextUnread);
      }

      setApiStatus("ready");
    }

    loadInitialData();
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("occultsaarthi_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-fontsize", fontSize);
    localStorage.setItem("occultsaarthi_fontsize", fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem("occultsaarthi_lang", language);
  }, [language]);

  const t = (key) => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS.English[key] || key;
  };

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "premium-dark" || prev === "dark" ? "elegant-light" : "premium-dark"
    );
  };

  const login = async ({ email, password, oauthProvider }) => {
    const cleanEmail = (email || "").trim().toLowerCase();

    if (oauthProvider === "google" || oauthProvider === "passkey") {
      const userProfile = DEFAULT_PERSON;
      setActivePerson(userProfile);
      setIsAuthenticated(true);
      localStorage.setItem("occultsaarthi_auth", "true");
      localStorage.setItem("occultsaarthi_user", JSON.stringify(userProfile));
      return { ok: true, user: userProfile };
    }

    if (!cleanEmail || !password) {
      return { ok: false, error: "Please enter both email and password." };
    }

    const apiRes = await OccultApi.login({ email: cleanEmail, password }, null);
    if (apiRes?.user) {
      setActivePerson(apiRes.user);
      setIsAuthenticated(true);
      localStorage.setItem("occultsaarthi_auth", "true");
      localStorage.setItem("occultsaarthi_user", JSON.stringify(apiRes.user));
      return { ok: true, user: apiRes.user };
    }

    const accounts = getStoredAccounts();
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === password
    );

    if (!matched) {
      return {
        ok: false,
        error: "Invalid email or password. (Guest login: guest@occultsaarthi.com / password123)",
      };
    }

    const { password: _ignored, ...safeUser } = matched;
    setActivePerson(safeUser);
    setIsAuthenticated(true);
    localStorage.setItem("occultsaarthi_auth", "true");
    localStorage.setItem("occultsaarthi_user", JSON.stringify(safeUser));
    return { ok: true, user: safeUser };
  };

  const register = async ({ name, email, password, dob, place }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim() || !cleanEmail || !dob.trim() || !password) {
      return { ok: false, error: "Please fill in all required fields." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters long." };
    }

    const accounts = getStoredAccounts();
    if (accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists. Please Sign In." };
    }

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    const newAccount = {
      id: slug || `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      dob: dob.trim(),
      place: place.trim() || "India",
    };

    const updatedAccounts = [...accounts, newAccount];
    localStorage.setItem("occultsaarthi_accounts", JSON.stringify(updatedAccounts));

    await OccultApi.register(newAccount, { user: newAccount, credits: 20 });

    const { password: _ignored, ...safeUser } = newAccount;
    setActivePerson(safeUser);
    setCredits(20);
    setIsAuthenticated(true);
    localStorage.setItem("occultsaarthi_auth", "true");
    localStorage.setItem("occultsaarthi_user", JSON.stringify(safeUser));
    return { ok: true, user: safeUser };
  };

  const logout = async () => {
    await OccultApi.logout(null);
    setIsAuthenticated(false);
    localStorage.setItem("occultsaarthi_auth", "false");
  };

  const spendCredits = async (amount, reason = "module_unlock") => {
    if (credits < amount) return false;
    const nextBalance = credits - amount;
    const res = await OccultApi.deductCredits(
      { amount, reason, personId: activePerson.id },
      { credits: nextBalance }
    );
    setCredits(typeof res?.credits === "number" ? res.credits : nextBalance);
    return true;
  };

  const askChartAssistant = async (question) => {
    const fallbackReply = `Based on ${activePerson.name}'s chart (${activePerson.dob}), focus on steady timing, clear priorities, and balanced decisions for: "${question}".`;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          person: activePerson,
          language,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.reply) return data.reply;
      }
    } catch {
      // Fall through to OccultApi / local fallback
    }

    const res = await OccultApi.askAssistant(
      { question, person: activePerson, language },
      { reply: fallbackReply }
    );
    return res?.reply || fallbackReply;
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        login,
        register,
        logout,
        credits,
        setCredits,
        spendCredits,
        unreadNotifications,
        setUnreadNotifications,
        language,
        setLanguage,
        t,
        theme,
        setTheme,
        toggleTheme,
        fontSize,
        setFontSize,
        activePerson,
        setActivePerson,
        askChartAssistant,
        apiStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}