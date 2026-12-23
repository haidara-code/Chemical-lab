import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onFinish, 500);
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-lab-bg flex flex-col items-center justify-center"
        >
          {/* Animated molecules background */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${10 + (i % 3) * 8}px`,
                  height: `${10 + (i % 3) * 8}px`,
                  background: i % 2 === 0 ? "rgba(0,229,255,0.15)" : "rgba(124,77,255,0.15)",
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                }}
                animate={{
                  x: [0, (i % 2 ? 30 : -30), 0],
                  y: [0, (i % 2 ? -40 : 40), 0],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 4 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="text-7xl mb-4 relative z-10"
          >
            🧪
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-black neon-text relative z-10"
          >
            {t("app.title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xs text-slate-400 mt-2 relative z-10"
          >
            {t("app.subtitle")}
          </motion.p>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 200 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="h-1 bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full mt-6 relative z-10"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ delay: 1, duration: 1, repeat: Infinity }}
            className="text-[10px] text-slate-500 mt-3 relative z-10"
          >
            {t("common.loading")}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
