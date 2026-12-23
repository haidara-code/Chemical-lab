import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../store/authStore";

const navItems = [
  { to: "/", icon: "🏠", key: "home" },
  { to: "/lab", icon: "🧪", key: "lab" },
  { to: "/periodic", icon: "📊", key: "periodic" },
  { to: "/missions", icon: "🏆", key: "missions" },
  { to: "/stats", icon: "📈", key: "stats" },
  { to: "/account", icon: "👤", key: "account" },
];

export default function BottomNav() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-lab-bg/90 backdrop-blur-lg border-t border-lab-border">
      <div className="max-w-6xl mx-auto flex items-center justify-around px-1 py-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "nav-item-active" : ""} min-w-[48px]`
            }
          >
            {({ isActive }) => (
              <div className="flex flex-col items-center gap-0.5 relative">
                <span className={`text-lg transition-transform ${isActive ? "scale-110" : ""}`}>
                  {item.icon}
                  {item.key === "account" && isAuthenticated && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-lab-safe rounded-full border border-lab-bg" />
                  )}
                </span>
                <span className="text-[9px] font-semibold">{t(`nav.${item.key}`)}</span>
              </div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
