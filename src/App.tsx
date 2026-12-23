import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import BadgePopup from "./components/BadgePopup";
import SplashScreen from "./components/SplashScreen";
import HomePage from "./pages/HomePage";
import LabPage from "./pages/LabPage";
import PeriodicTablePage from "./pages/PeriodicTablePage";
import NotebookPage from "./pages/NotebookPage";
import MissionsPage from "./pages/MissionsPage";
import StatsPage from "./pages/StatsPage";
import AccountPage from "./pages/AccountPage";

export default function App() {
  const { i18n } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen flex flex-col bg-lab-bg">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-lab-neon/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-lab-neon2/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lab-neon/5 rounded-full blur-3xl" />
        {/* Floating molecules */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${20 + i * 10}px`,
              height: `${20 + i * 10}px`,
              background: i % 2 ? "rgba(0,229,255,0.3)" : "rgba(124,77,255,0.3)",
              left: `${10 + i * 15}%`,
              top: `${20 + (i * 13) % 60}%`,
              animation: `float-mol ${8 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <Header />

      <main className="flex-1 relative z-10 pb-24 pt-2">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/periodic" element={<PeriodicTablePage />} />
          <Route path="/notebook" element={<NotebookPage />} />
          <Route path="/missions" element={<MissionsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <BottomNav />
      <BadgePopup />
    </div>
  );
}
