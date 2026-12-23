// ============================================================
//  متجر اللعبة — Game Store (XP, Badges, Notebook, Quiz)
// ============================================================

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BADGE_MAP, type Badge } from "../data/missions";
import type { Reaction } from "../data/reactions";
import type { Language } from "../i18n";

export interface NotebookEntry {
  id: string;          // reaction id
  reactionId: string;
  materialsAr: string;
  materialsEn: string;
  productsAr: string;
  productsEn: string;
  explanationAr: string;
  explanationEn: string;
  xp: number;
  timestamp: number;
}

export interface LevelInfo {
  level: number;
  titleAr: string;
  titleEn: string;
  minXp: number;
  maxXp: number;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, titleAr: "مبتدئ", titleEn: "Beginner", minXp: 0, maxXp: 100 },
  { level: 2, titleAr: "طالب", titleEn: "Student", minXp: 100, maxXp: 300 },
  { level: 3, titleAr: "باحث", titleEn: "Researcher", minXp: 300, maxXp: 600 },
  { level: 4, titleAr: "كيميائي", titleEn: "Chemist", minXp: 600, maxXp: 1000 },
  { level: 5, titleAr: "خبير", titleEn: "Expert", minXp: 1000, maxXp: 2000 },
  { level: 6, titleAr: "أستاذ الكيمياء", titleEn: "Chemistry Master", minXp: 2000, maxXp: 99999 },
];

export function getLevelInfo(xp: number): LevelInfo {
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp && xp < lvl.maxXp) return lvl;
  }
  return LEVELS[LEVELS.length - 1];
}

export function getLevelProgress(xp: number): number {
  const info = getLevelInfo(xp);
  const range = info.maxXp - info.minXp;
  const current = xp - info.minXp;
  return Math.min(100, (current / range) * 100);
}

interface GameState {
  // XP & Level
  xp: number;
  addXp: (amount: number) => void;

  // Badges
  earnedBadges: string[];
  earnBadge: (badgeId: string) => boolean;
  hasBadge: (badgeId: string) => boolean;

  // Notebook
  notebook: NotebookEntry[];
  discoveredReactionIds: string[];
  addReactionToNotebook: (reaction: Reaction) => void;
  clearNotebook: () => void;

  // Missions
  completedMissions: string[];
  completeMission: (missionId: string) => void;

  // Quiz
  quizCorrectCount: number;
  addQuizCorrect: () => void;

  // Stats
  totalExperiments: number;
  incrementExperiments: () => void;

  // Safety warnings read
  safetyWarningsRead: number;
  incrementSafetyRead: () => void;

  // Periodic table visited
  periodicVisited: boolean;
  setPeriodicVisited: () => void;

  // Recent badge popup
  recentBadge: string | null;
  clearRecentBadge: () => void;

  // Reset
  reset: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      addXp: (amount) => set((s) => ({ xp: s.xp + amount })),

      earnedBadges: [],
      earnBadge: (badgeId) => {
        if (get().earnedBadges.includes(badgeId)) return false;
        set((s) => ({ earnedBadges: [...s.earnedBadges, badgeId], recentBadge: badgeId }));
        return true;
      },
      hasBadge: (badgeId) => get().earnedBadges.includes(badgeId),

      notebook: [],
      discoveredReactionIds: [],
      addReactionToNotebook: (reaction) => {
        const isFirst = !get().discoveredReactionIds.includes(reaction.id);
        const entry: NotebookEntry = {
          id: `${reaction.id}-${Date.now()}`,
          reactionId: reaction.id,
          materialsAr: reaction.reactants.map((r) => r).join(" + "),
          materialsEn: reaction.reactants.join(" + "),
          productsAr: reaction.productNamesAr,
          productsEn: reaction.productNamesEn,
          explanationAr: reaction.explanationAr,
          explanationEn: reaction.explanationEn,
          xp: reaction.xp,
          timestamp: Date.now(),
        };
        set((s) => ({
          notebook: [entry, ...s.notebook],
          discoveredReactionIds: isFirst
            ? [...s.discoveredReactionIds, reaction.id]
            : s.discoveredReactionIds,
        }));

        // Auto-award badges based on discovery count
        const count = get().discoveredReactionIds.length;
        if (isFirst) {
          if (count >= 1) get().earnBadge("first_reaction");
          if (count >= 5) get().earnBadge("discoverer");
          if (count >= 10) get().earnBadge("scientist");
          if (count >= 20) get().earnBadge("master");
          if (count >= 40) get().earnBadge("legend");
        }

        // Reaction-specific badges
        if (reaction.badgeId) {
          get().earnBadge(reaction.badgeId);
        }
        if (reaction.result.type === "dangerous") {
          get().earnBadge("first_explosion");
        }
      },
      clearNotebook: () => set({ notebook: [], discoveredReactionIds: [] }),

      completedMissions: [],
      completeMission: (missionId) => {
        if (!get().completedMissions.includes(missionId)) {
          set((s) => ({ completedMissions: [...s.completedMissions, missionId] }));
        }
      },

      quizCorrectCount: 0,
      addQuizCorrect: () => {
        set((s) => {
          const newCount = s.quizCorrectCount + 1;
          const updates: Partial<GameState> = { quizCorrectCount: newCount };
          if (newCount >= 5) {
            updates.earnedBadges = s.earnedBadges.includes("quiz_master")
              ? s.earnedBadges
              : [...s.earnedBadges, "quiz_master"];
            updates.recentBadge = s.earnedBadges.includes("quiz_master") ? s.recentBadge : "quiz_master";
          }
          return updates;
        });
      },

      totalExperiments: 0,
      incrementExperiments: () => set((s) => ({ totalExperiments: s.totalExperiments + 1 })),

      safetyWarningsRead: 0,
      incrementSafetyRead: () => {
        set((s) => {
          const newCount = s.safetyWarningsRead + 1;
          const updates: Partial<GameState> = { safetyWarningsRead: newCount };
          if (newCount >= 3) {
            updates.earnedBadges = s.earnedBadges.includes("safe_player")
              ? s.earnedBadges
              : [...s.earnedBadges, "safe_player"];
            updates.recentBadge = s.earnedBadges.includes("safe_player") ? s.recentBadge : "safe_player";
          }
          return updates;
        });
      },

      periodicVisited: false,
      setPeriodicVisited: () => {
        if (!get().periodicVisited) {
          set((s) => ({
            periodicVisited: true,
            earnedBadges: s.earnedBadges.includes("periodic_explorer")
              ? s.earnedBadges
              : [...s.earnedBadges, "periodic_explorer"],
            recentBadge: s.earnedBadges.includes("periodic_explorer") ? s.recentBadge : "periodic_explorer",
          }));
        } else {
          set({ periodicVisited: true });
        }
      },

      recentBadge: null,
      clearRecentBadge: () => set({ recentBadge: null }),

      reset: () => set({
        xp: 0,
        earnedBadges: [],
        notebook: [],
        discoveredReactionIds: [],
        completedMissions: [],
        quizCorrectCount: 0,
        totalExperiments: 0,
        safetyWarningsRead: 0,
        periodicVisited: false,
        recentBadge: null,
      }),
    }),
    { name: "chemlab-game" }
  )
);
