// ============================================================
//  متجر المزامنة — Cloud Sync Store
//  يربط gameStore بالخادم لحفظ التقدّم سحابيًا
// ============================================================

import { useAuthStore, API_URL } from "./authStore";
import { useGameStore } from "./gameStore";

// مزامنة التقدّم المحلي مع السحابة
export async function syncToCloud(): Promise<{ success: boolean; error?: string }> {
  const { isAuthenticated, getAuthHeaders } = useAuthStore.getState();
  if (!isAuthenticated) return { success: false, error: "غير مسجّل الدخول" };

  const game = useGameStore.getState();
  const data = {
    xp: game.xp,
    earnedBadges: game.earnedBadges,
    discoveredReactions: game.discoveredReactionIds,
    completedMissions: game.completedMissions,
    notebook: game.notebook,
    quizCorrectCount: game.quizCorrectCount,
    totalExperiments: game.totalExperiments,
    safetyWarningsRead: game.safetyWarningsRead,
    periodicVisited: game.periodicVisited,
  };

  try {
    const res = await fetch(`${API_URL}/api/progress`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      return { success: false, error: err.error };
    }
    return { success: true };
  } catch {
    return { success: false, error: "تعذّر الاتصال بالخادم" };
  }
}

// تحميل التقدّم من السحابة
export async function syncFromCloud(): Promise<{ success: boolean; error?: string }> {
  const { isAuthenticated, getAuthHeaders } = useAuthStore.getState();
  if (!isAuthenticated) return { success: false, error: "غير مسجّل الدخول" };

  try {
    const res = await fetch(`${API_URL}/api/progress`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      return { success: false, error: err.error };
    }
    const data = await res.json();

    // تحديث المتجر المحلي بالبيانات السحابية
    const game = useGameStore.getState();
    useGameStore.setState({
      xp: data.xp,
      earnedBadges: data.earnedBadges,
      discoveredReactionIds: data.discoveredReactions,
      completedMissions: data.completedMissions,
      notebook: data.notebook,
      quizCorrectCount: data.quizCorrectCount,
      totalExperiments: data.totalExperiments,
      safetyWarningsRead: data.safetyWarningsRead,
      periodicVisited: data.periodicVisited,
    });

    return { success: true };
  } catch {
    return { success: false, error: "تعذّر الاتصال بالخادم" };
  }
}

// جلب لوحة الصدارة
export async function fetchLeaderboard(): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/api/leaderboard`);
    if (!res.ok) return { success: false, error: "خطأ في جلب لوحة الصدارة" };
    const data = await res.json();
    return { success: true, data };
  } catch {
    return { success: false, error: "تعذّر الاتصال بالخادم" };
  }
}
