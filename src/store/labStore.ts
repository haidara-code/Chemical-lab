// ============================================================
//  متجر المختبر — Lab Store (النسخة المحسّنة)
// ============================================================

import { create } from "zustand";
import { evaluateBeaker, type Reaction, type ReactionReport } from "../data/reactions";

export interface BeakerItem {
  materialId: string;
  quantity: number; // 1-3 scoops
}

interface LabState {
  // Beaker
  beaker: BeakerItem[];
  addToBeaker: (materialId: string) => void;
  removeFromBeaker: (materialId: string) => void;
  clearBeaker: () => void;
  beakerMaterialIds: () => string[];

  // Catalyst (separate from beaker)
  catalyst: string | null;
  setCatalyst: (catalystId: string | null) => void;

  // Temperature
  temperature: number;
  setTemperature: (temp: number) => void;
  heatUp: () => void;
  coolDown: () => void;

  // Stirring
  isStirring: boolean;
  toggleStir: () => void;

  // Reaction
  isRunning: boolean;
  lastReaction: Reaction | null;
  lastReport: ReactionReport | null;
  reactionAnimating: boolean;
  reactionStartTime: number;
  runReaction: () => void;
  clearResult: () => void;
}

export const useLabStore = create<LabState>((set, get) => ({
  beaker: [],
  addToBeaker: (materialId) => {
    const existing = get().beaker.find((b) => b.materialId === materialId);
    if (existing) {
      if (existing.quantity < 3) {
        set((s) => ({
          beaker: s.beaker.map((b) =>
            b.materialId === materialId ? { ...b, quantity: b.quantity + 1 } : b
          ),
        }));
      }
    } else {
      if (get().beaker.length >= 5) return; // max 5 materials
      set((s) => ({ beaker: [...s.beaker, { materialId, quantity: 1 }] }));
    }
    set({ lastReport: null, lastReaction: null });
  },
  removeFromBeaker: (materialId) => {
    set((s) => ({ beaker: s.beaker.filter((b) => b.materialId !== materialId) }));
    set({ lastReport: null, lastReaction: null });
  },
  clearBeaker: () => set({ beaker: [], catalyst: null, lastReport: null, lastReaction: null, temperature: 25 }),
  beakerMaterialIds: () => {
    const expanded: string[] = [];
    get().beaker.forEach((b) => {
      for (let i = 0; i < b.quantity; i++) expanded.push(b.materialId);
    });
    return expanded;
  },

  catalyst: null,
  setCatalyst: (catalystId) => {
    set((s) => ({
      catalyst: s.catalyst === catalystId ? null : catalystId,
      lastReport: null,
      lastReaction: null,
    }));
  },

  temperature: 25,
  setTemperature: (temp) => set({ temperature: Math.max(0, Math.min(1000, temp)), lastReport: null, lastReaction: null }),
  heatUp: () => set((s) => ({ temperature: Math.min(1000, s.temperature + 50), lastReport: null, lastReaction: null })),
  coolDown: () => set((s) => ({ temperature: Math.max(0, s.temperature - 50), lastReport: null, lastReaction: null })),

  isStirring: false,
  toggleStir: () => set((s) => ({ isStirring: !s.isStirring })),

  isRunning: false,
  lastReaction: null,
  lastReport: null,
  reactionAnimating: false,
  reactionStartTime: 0,
  runReaction: () => {
    const contents = get().beakerMaterialIds();
    const temp = get().temperature;
    const catalyst = get().catalyst || undefined;
    const report = evaluateBeaker(contents, temp, catalyst);

    // Determine animation duration based on intensity
    const duration = report.reaction
      ? Math.min(4000, 1500 + report.reaction.result.intensity * 30)
      : 1500;

    set({
      isRunning: true,
      reactionAnimating: true,
      reactionStartTime: Date.now(),
      lastReport: report,
      lastReaction: report.reaction,
    });

    setTimeout(() => {
      set({ isRunning: false, reactionAnimating: false });
    }, duration);
  },
  clearResult: () => set({ lastReport: null, lastReaction: null }),
}));
