import { useTranslation } from "react-i18next";
import { useLabStore } from "../store/labStore";
import { MATERIAL_MAP } from "../data/materials";

export default function SafetyIndicator() {
  const { t } = useTranslation();
  const beaker = useLabStore((s) => s.beaker);
  const temperature = useLabStore((s) => s.temperature);

  // Determine safety level from beaker contents + temperature
  let level: "safe" | "caution" | "danger" = "safe";

  for (const item of beaker) {
    const m = MATERIAL_MAP[item.materialId];
    if (!m) continue;
    if (m.danger === "danger") level = "danger";
    else if (m.danger === "caution" && level !== "danger") level = "caution";
  }

  if (temperature >= 200 && level !== "danger") level = "caution";
  if (temperature >= 400) level = "danger";

  const config = {
    safe: { color: "#2ed573", bg: "rgba(46,213,115,0.1)", border: "rgba(46,213,115,0.3)", icon: "✅", label: t("lab.safe") },
    caution: { color: "#ffa502", bg: "rgba(255,165,2,0.1)", border: "rgba(255,165,2,0.3)", icon: "⚡", label: t("lab.caution") },
    danger: { color: "#ff4757", bg: "rgba(255,71,87,0.1)", border: "rgba(255,71,87,0.3)", icon: "⚠️", label: t("lab.danger") },
  };

  const c = config[level];

  return (
    <div
      className="flex items-center gap-2 rounded-lg px-3 py-1.5 border text-xs font-bold"
      style={{ background: c.bg, borderColor: c.border, color: c.color }}
    >
      <span>{c.icon}</span>
      <span>{t("lab.safety")}: {c.label}</span>
    </div>
  );
}
