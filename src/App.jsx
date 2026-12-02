import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import AssistantDrawer from "./components/AssistantDrawer";
import AuthPage from "./pages/AuthPage";
import AnalysisHub from "./pages/AnalysisHub";
import NumerologyReport from "./pages/NumerologyReport";
import Notifications from "./pages/Notifications";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Support from "./pages/Support";
import {
  AstrologyPage,
  PalmistryPage,
  VastuPage,
  VedicCardsPage,
} from "./pages/modules/UploadAndChartModules";
import {
  MobileNumerologyPage,
  VehicleNumerologyPage,
  NameCorrectionPage,
  KundliMilanPage,
  PrashnaKundliPage,
  NaamkaranPage,
} from "./pages/modules/NumerologyToolsModules";
import {
  BookConsultationPage,
  ScientificLogoPage,
  WriteToCeoPage,
  InsightAiPage,
} from "./pages/modules/ServiceAndFeedbackModules";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppRoutes() {
  const { isAuthenticated, activePerson } = useApp();
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setAssistantOpen(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const handleAssistantTrigger = (event) => {
      if (!isAuthenticated) return;
      const target = event.target.closest("button, [role='button'], [data-open-assistant]");
      if (!target) return;
      if (target.closest("[data-assistant-drawer='true']")) return;

      const label = (target.textContent || "").toLowerCase();
      if (
        target.hasAttribute("data-open-assistant") ||
        label.includes("ask anything") ||
        label.includes("ask me anything") ||
        label.includes("how can i help you")
      ) {
        event.preventDefault();
        event.stopPropagation();

        // Hide/close any legacy static/modal assistant panel on the underlying page
        document.querySelectorAll("[data-legacy-assistant]").forEach((el) => {
          if (el instanceof HTMLElement) {
            el.style.display = "none";
          }
        });

        setAssistantOpen(true);
      }
    };

    document.addEventListener("click", handleAssistantTrigger, true);
    return () => document.removeEventListener("click", handleAssistantTrigger, true);
  }, [isAuthenticated]);

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to={`/analysis/${activePerson.id}`} replace />
            ) : (
              <AuthPage />
            )
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to={`/analysis/${activePerson.id}`} replace />
            ) : (
              <AuthPage />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to={`/analysis/${activePerson.id}`} replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Protected Core Pages */}
        <Route
          path="/analysis/:id"
          element={
            <ProtectedRoute>
              <AnalysisHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <NumerologyReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report/:reportId"
          element={
            <ProtectedRoute>
              <NumerologyReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/support"
          element={
            <ProtectedRoute>
              <Support />
            </ProtectedRoute>
          }
        />

        {/* Protected 14 Discipline Sub-Pages */}
        <Route
          path="/analysis/astrology"
          element={
            <ProtectedRoute>
              <AstrologyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/palmistry"
          element={
            <ProtectedRoute>
              <PalmistryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/vastu"
          element={
            <ProtectedRoute>
              <VastuPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/vedic-cards"
          element={
            <ProtectedRoute>
              <VedicCardsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/book-consultation"
          element={
            <ProtectedRoute>
              <BookConsultationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/mobile-numerology"
          element={
            <ProtectedRoute>
              <MobileNumerologyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/vehicle-numerology"
          element={
            <ProtectedRoute>
              <VehicleNumerologyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/name-correction"
          element={
            <ProtectedRoute>
              <NameCorrectionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/kundli-milan"
          element={
            <ProtectedRoute>
              <KundliMilanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/insight-ai"
          element={
            <ProtectedRoute>
              <InsightAiPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/scientific-logo-design"
          element={
            <ProtectedRoute>
              <ScientificLogoPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/prashna-kundli"
          element={
            <ProtectedRoute>
              <PrashnaKundliPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/naamkaran"
          element={
            <ProtectedRoute>
              <NaamkaranPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis/write-to-ceo"
          element={
            <ProtectedRoute>
              <WriteToCeoPage />
            </ProtectedRoute>
          }
        />
      </Routes>

      {isAuthenticated && (
        <>
          <AssistantDrawer
            isOpen={assistantOpen}
            open={assistantOpen}
            onClose={() => setAssistantOpen(false)}
          />

          <a
            href="https://wa.me/919594713552"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Support"
            className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-xl text-white shadow-lg hover:bg-emerald-400"
            title="Chat on WhatsApp"
          >
            💬
          </a>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}