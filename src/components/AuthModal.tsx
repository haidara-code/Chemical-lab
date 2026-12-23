import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../store/authStore";
import { syncFromCloud } from "../store/syncStore";

interface Props {
  onClose: () => void;
}

export default function AuthModal({ onClose }: Props) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const [mode, setMode] = useState<"login" | "register">("register");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const register = useAuthStore((s) => s.register);
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = mode === "register" ? await register(username, password) : await login(username, password);

    setLoading(false);

    if (result.success) {
      setSuccess(true);
      // تحميل التقدّم السحابي
      if (mode === "login") {
        await syncFromCloud();
      }
      setTimeout(onClose, 1500);
    } else {
      setError(result.error || "خطأ غير معروف");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card w-full max-w-md p-6"
        >
          {success ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                className="text-5xl"
              >
                ✅
              </motion.div>
              <p className="text-sm font-bold text-lab-safe">
                {isAr ? "تم بنجاح! جارٍ التحميل..." : "Success! Loading..."}
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-5">
                <div className="text-3xl mb-2">☁️</div>
                <h2 className="text-lg font-bold text-lab-neon">
                  {mode === "register" ? (isAr ? "إنشاء حساب سحابي" : "Create Cloud Account") : (isAr ? "تسجيل الدخول" : "Sign In")}
                </h2>
                <p className="text-[10px] text-slate-400 mt-1">
                  {isAr ? "احفظ تقدّمك وادخل لوحة الصدارة من أي جهاز" : "Save your progress and join the leaderboard from any device"}
                </p>
              </div>

              {/* Mode toggle */}
              <div className="flex gap-1.5 mb-4 bg-lab-surface rounded-lg p-1">
                <button
                  onClick={() => { setMode("register"); setError(""); }}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                    mode === "register" ? "bg-lab-neon text-lab-bg" : "text-slate-400"
                  }`}
                >
                  {isAr ? "حساب جديد" : "Register"}
                </button>
                <button
                  onClick={() => { setMode("login"); setError(""); }}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                    mode === "login" ? "bg-lab-neon text-lab-bg" : "text-slate-400"
                  }`}
                >
                  {isAr ? "دخول" : "Login"}
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 font-semibold block mb-1">
                    {isAr ? "اسم المستخدم" : "Username"}
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={isAr ? "اختر اسمًا (3 أحرف+)" : "Choose a name (3+ chars)"}
                    className="w-full px-3 py-2.5 rounded-lg bg-lab-surface border border-lab-border text-sm text-slate-100 focus:outline-none focus:border-lab-neon/50"
                    autoFocus
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-semibold block mb-1">
                    {isAr ? "كلمة المرور" : "Password"}
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isAr ? "6 أحرف على الأقل" : "At least 6 characters"}
                    className="w-full px-3 py-2.5 rounded-lg bg-lab-surface border border-lab-border text-sm text-slate-100 focus:outline-none focus:border-lab-neon/50"
                    required
                  />
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-lab-danger/15 border border-lab-danger/30 rounded-lg px-3 py-2 text-xs text-red-300"
                  >
                    ⚠️ {error}
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  {loading ? "..." : (mode === "register" ? (isAr ? "إنشاء الحساب" : "Create Account") : (isAr ? "دخول" : "Sign In"))}
                </button>
              </form>

              {/* Close */}
              <button onClick={onClose} className="w-full text-center text-[10px] text-slate-500 mt-3 hover:text-slate-400">
                {isAr ? "إلغاء" : "Cancel"}
              </button>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
