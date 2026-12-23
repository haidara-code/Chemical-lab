import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import PeriodicTable from "../components/PeriodicTable";
import { useGameStore } from "../store/gameStore";

export default function PeriodicTablePage() {
  const { t } = useTranslation();
  const setPeriodicVisited = useGameStore((s) => s.setPeriodicVisited);

  useEffect(() => {
    setPeriodicVisited();
  }, [setPeriodicVisited]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold neon-text flex items-center gap-2 mb-1">
          📊 {t("periodic.title")}
        </h1>
        <p className="text-sm text-slate-400 mb-4">{t("periodic.subtitle")}</p>

        <PeriodicTable />
      </motion.div>
    </div>
  );
}
