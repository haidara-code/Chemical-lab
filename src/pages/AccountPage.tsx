import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { useGameStore, getLevelInfo, getLevelProgress } from "../store/gameStore";
import { syncToCloud, syncFromCloud, fetchLeaderboard } from "../store/syncStore";
import AuthModal from "../components/AuthModal";

export default function AccountPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const { isAuthenticated, user, logout } = useAuthStore();
  const xp = useGameStore((s) => s.xp);
  const earnedBadges = useGameStore((s) => s.earnedBadges);
  const discoveredReactionIds = useGameStore((s) => s.discoveredReactionIds);
  const levelInfo = getLevelInfo(xp);
  const progress = getLevelProgress(xp);

  const [showAuth, setShowAuth] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState("");
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // تحميل لوحة الصدارة عند تسجيل الدخول
  useEffect(() => {
    if (isAuthenticated) {
      loadLeaderboard();
    }
  }, [isAuthenticated]);

  const loadLeaderboard = async () => {
    const result = await fetchLeaderboard();
    if (result.success && result.data) {
      setLeaderboard(result.data);
      setShowLeaderboard(true);
    }
  };

  const handleSyncUp = async () => {
    setSyncing(true);
    setSyncMsg("");
    const result = await syncToCloud();
    setSyncing(false);
    setSyncMsg(result.success ? (isAr ? "✅ تم رفع التقدّم للسحابة!" : "✅ Progress synced to cloud!") : `❌ ${result.error}`);
    setTimeout(() => setSyncMsg(""), 3000);
  };

  const handleSyncDown = async () => {
    setSyncing(true);
    setSyncMsg("");
    const result = await syncFromCloud();
    setSyncing(false);
    setSyncMsg(result.success ? (isAr ? "✅ تم تحميل التقدّم من السحابة!" : "✅ Progress loaded from cloud!") : `❌ ${result.error}`);
    setTimeout(() => setSyncMsg(""), 3000);
  };

  // === غير مسجّل الدخول ===
  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold neon-text flex items-center gap-2 mb-4">
          👤 {isAr ? "حسابي" : "My Account"}
        </h1>

        <div className="glass-card p-6 text-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-3"
          >
            ☁️
          </motion.div>
          <h2 className="text-lg font-bold text-white mb-2">
            {isAr ? "احفظ تقدّمك على السحابة!" : "Save Your Progress in the Cloud!"}
          </h2>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">
            {isAr
              ? "أنشئ حسابًا مجانيًا لحفظ نقاطك وشاراتك وادخل لوحة الصدارة. تقدّمك يتبعك من أي جهاز!"
              : "Create a free account to save your XP, badges, and join the leaderboard. Your progress follows you across devices!"}
          </p>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-lab-surface/50 rounded-lg p-3 border border-lab-border/50">
              <div className="text-xl mb-1">💾</div>
              <div className="text-[10px] text-slate-300 font-semibold">{isAr ? "حفظ سحابي" : "Cloud Save"}</div>
            </div>
            <div className="bg-lab-surface/50 rounded-lg p-3 border border-lab-border/50">
              <div className="text-xl mb-1">📱</div>
              <div className="text-[10px] text-slate-300 font-semibold">{isAr ? "من أي جهاز" : "Any Device"}</div>
            </div>
            <div className="bg-lab-surface/50 rounded-lg p-3 border border-lab-border/50">
              <div className="text-xl mb-1">🏆</div>
              <div className="text-[10px] text-slate-300 font-semibold">{isAr ? "لوحة الصدارة" : "Leaderboard"}</div>
            </div>
            <div className="bg-lab-surface/50 rounded-lg p-3 border border-lab-border/50">
              <div className="text-xl mb-1">🔒</div>
              <div className="text-[10px] text-slate-300 font-semibold">{isAr ? "آمن ومجاني" : "Safe & Free"}</div>
            </div>
          </div>

          <button onClick={() => setShowAuth(true)} className="btn-primary w-full">
            ☁️ {isAr ? "ابدأ الآن — أنشئ حسابًا" : "Get Started — Create Account"}
          </button>

          <p className="text-[10px] text-slate-500 mt-3">
            {isAr ? "تقدّمك الحالي محفوظ محليًا في المتصفح حتى بدون حساب" : "Your current progress is saved locally in the browser even without an account"}
          </p>
        </div>

        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </div>
    );
  }

  // === مسجّل الدخول ===
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold neon-text flex items-center gap-2 mb-4">
        👤 {isAr ? "حسابي" : "My Account"}
      </h1>

      {/* معلومات المستخدم */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 mb-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-lab-neon to-lab-neon2 flex items-center justify-center text-xl font-bold text-lab-bg">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-white">{user?.username}</div>
            <div className="text-[10px] text-lab-safe flex items-center gap-1">
              <span>●</span> {isAr ? "متصل بالسحابة" : "Connected to cloud"}
            </div>
          </div>
          <button onClick={logout} className="btn-danger text-xs px-3 py-1.5">
            {isAr ? "خروج" : "Logout"}
          </button>
        </div>
      </motion.div>

      {/* ملخص التقدّم */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-4"
      >
        <h3 className="text-sm font-bold text-lab-neon mb-3">{isAr ? "تقدّمي" : "My Progress"}</h3>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-lab-surface/50 rounded-lg p-2 text-center border border-lab-border/50">
            <div className="text-lg font-bold text-lab-neon">{xp}</div>
            <div className="text-[9px] text-slate-400">{t("home.xp")}</div>
          </div>
          <div className="bg-lab-surface/50 rounded-lg p-2 text-center border border-lab-border/50">
            <div className="text-lg font-bold text-lab-neon2">{levelInfo.level}</div>
            <div className="text-[9px] text-slate-400">{t("home.level")}</div>
          </div>
          <div className="bg-lab-surface/50 rounded-lg p-2 text-center border border-lab-border/50">
            <div className="text-lg font-bold text-lab-safe">{discoveredReactionIds.length}</div>
            <div className="text-[9px] text-slate-400">{isAr ? "تفاعلات" : "Reactions"}</div>
          </div>
        </div>
        <div className="text-[10px] text-slate-500 mb-1">
          {isAr ? levelInfo.titleAr : levelInfo.titleEn} — {progress.toFixed(0)}%
        </div>
        <div className="h-2 bg-lab-surface rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full" style={{ width: `${progress}%` }} />
        </div>
      </motion.div>

      {/* المزامنة */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-4 mb-4"
      >
        <h3 className="text-sm font-bold text-lab-neon mb-3 flex items-center gap-2">
          ☁️ {isAr ? "المزامنة السحابية" : "Cloud Sync"}
        </h3>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            onClick={handleSyncUp}
            disabled={syncing}
            className="btn-primary text-xs disabled:opacity-50"
          >
            {syncing ? "..." : "⬆️"} {isAr ? "رفع للسحابة" : "Sync Up"}
          </button>
          <button
            onClick={handleSyncDown}
            disabled={syncing}
            className="btn-secondary text-xs disabled:opacity-50"
          >
            {syncing ? "..." : "⬇️"} {isAr ? "تحميل من السحابة" : "Sync Down"}
          </button>
        </div>
        {syncMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-center mt-2 font-semibold"
          >
            {syncMsg}
          </motion.div>
        )}
      </motion.div>

      {/* لوحة الصدارة */}
      {showLeaderboard && leaderboard.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4"
        >
          <h3 className="text-sm font-bold text-lab-neon mb-3 flex items-center gap-2">
            🏆 {isAr ? "لوحة الصدارة" : "Leaderboard"}
          </h3>
          <div className="flex flex-col gap-1">
            {leaderboard.slice(0, 20).map((entry, i) => {
              const isMe = entry.username === user?.username;
              return (
                <div
                  key={entry.user_id || i}
                  className={`flex items-center gap-2 rounded-lg p-2 ${
                    isMe ? "bg-lab-neon/15 border border-lab-neon/30" : "bg-lab-surface/40"
                  }`}
                >
                  <div className={`w-6 text-center text-xs font-bold ${
                    i === 0 ? "text-yellow-400" : i === 1 ? "text-slate-300" : i === 2 ? "text-orange-400" : "text-slate-500"
                  }`}>
                    {i < 3 ? ["🥇", "🥈", "🥉"][i] : `#${i + 1}`}
                  </div>
                  <div className="flex-1 text-xs font-semibold text-slate-200">
                    {entry.username} {isMe && <span className="text-[9px] text-lab-neon">({isAr ? "أنت" : "you"})</span>}
                  </div>
                  <div className="text-xs text-lab-neon font-bold">{entry.xp} XP</div>
                  <div className="text-[10px] text-slate-500">Lv.{entry.level}</div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
