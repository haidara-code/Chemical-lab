// ============================================================
//  خادم مختبر الكيمياء — حفظ التقدّم السحابي
//  Chemistry Lab Server — Cloud Progress Sync
// ============================================================

import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ============================================================
//  إعداد قاعدة البيانات (SQLite)
// ============================================================

const db = new Database(join(__dirname, "..", "data", "chemlab.db"));

// إنشاء الجداول
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER PRIMARY KEY,
    xp INTEGER DEFAULT 0,
    earned_badges TEXT DEFAULT '[]',
    discovered_reactions TEXT DEFAULT '[]',
    completed_missions TEXT DEFAULT '[]',
    notebook TEXT DEFAULT '[]',
    quiz_correct_count INTEGER DEFAULT 0,
    total_experiments INTEGER DEFAULT 0,
    safety_warnings_read INTEGER DEFAULT 0,
    periodic_visited INTEGER DEFAULT 0,
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS leaderboard (
    user_id INTEGER PRIMARY KEY,
    username TEXT NOT NULL,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    discovered_count INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// ============================================================
//  إعداد الخادم
// ============================================================

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "chemlab-secret-change-in-production";

app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "5mb" }));

// ============================================================
//  وسائط المصادقة
// ============================================================

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ error: "غير مصرّح — الرجاء تسجيل الدخول" });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    req.username = decoded.username;
    next();
  } catch {
    return res.status(401).json({ error: "رمز غير صالح" });
  }
}

// ============================================================
//  مسارات المصادقة (Auth)
// ============================================================

// تسجيل مستخدم جديد
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "اسم المستخدم وكلمة المرور مطلوبان" });
    }
    if (username.length < 3) {
      return res.status(400).json({ error: "اسم المستخدم قصير جدًا (3 أحرف على الأقل)" });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "كلمة المرور قصيرة جدًا (6 أحرف على الأقل)" });
    }

    // التحقق من عدم وجود المستخدم
    const existing = db.prepare("SELECT id FROM users WHERE username = ?").get(username);
    if (existing) {
      return res.status(409).json({ error: "اسم المستخدم محجوز مسبقًا" });
    }

    const hash = await bcrypt.hash(password, 10);
    const result = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)").run(username, hash);
    const userId = result.lastInsertRowid;

    // إنشاء سجل تقدّم فارغ
    db.prepare("INSERT INTO progress (user_id) VALUES (?)").run(userId);
    db.prepare("INSERT INTO leaderboard (user_id, username) VALUES (?, ?)").run(userId, username);

    const token = jwt.sign({ userId, username }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, userId, username });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "خطأ في الخادم" });
  }
});

// تسجيل الدخول
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "اسم المستخدم وكلمة المرور مطلوبان" });
    }

    const user = db.prepare("SELECT id, username, password_hash FROM users WHERE username = ?").get(username);
    if (!user) {
      return res.status(401).json({ error: "اسم المستخدم أو كلمة المرور غير صحيحة" });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "اسم المستخدم أو كلمة المرور غير صحيحة" });
    }

    const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, userId: user.id, username: user.username });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "خطأ في الخادم" });
  }
});

// ============================================================
//  مسارات التقدّم (Progress)
// ============================================================

// جلب التقدّم
app.get("/api/progress", authMiddleware, (req, res) => {
  const progress = db.prepare("SELECT * FROM progress WHERE user_id = ?").get(req.userId);
  if (!progress) {
    return res.json({ xp: 0, earnedBadges: [], discoveredReactions: [], completedMissions: [], notebook: [], quizCorrectCount: 0, totalExperiments: 0, safetyWarningsRead: 0, periodicVisited: false });
  }
  res.json({
    xp: progress.xp,
    earnedBadges: JSON.parse(progress.earned_badges),
    discoveredReactions: JSON.parse(progress.discovered_reactions),
    completedMissions: JSON.parse(progress.completed_missions),
    notebook: JSON.parse(progress.notebook),
    quizCorrectCount: progress.quiz_correct_count,
    totalExperiments: progress.total_experiments,
    safetyWarningsRead: progress.safety_warnings_read,
    periodicVisited: !!progress.periodic_visited,
  });
});

// حفظ التقدّم (مزامنة كاملة)
app.post("/api/progress", authMiddleware, (req, res) => {
  try {
    const data = req.body;
    const level = computeLevel(data.xp || 0);
    const discoveredCount = (data.discoveredReactions || []).length;

    db.prepare(`
      UPDATE progress SET
        xp = ?,
        earned_badges = ?,
        discovered_reactions = ?,
        completed_missions = ?,
        notebook = ?,
        quiz_correct_count = ?,
        total_experiments = ?,
        safety_warnings_read = ?,
        periodic_visited = ?,
        updated_at = datetime('now')
      WHERE user_id = ?
    `).run(
      data.xp || 0,
      JSON.stringify(data.earnedBadges || []),
      JSON.stringify(data.discoveredReactions || []),
      JSON.stringify(data.completedMissions || []),
      JSON.stringify(data.notebook || []),
      data.quizCorrectCount || 0,
      data.totalExperiments || 0,
      data.safetyWarningsRead || 0,
      data.periodicVisited ? 1 : 0,
      req.userId
    );

    // تحديث لوحة الصدارة
    db.prepare(`
      UPDATE leaderboard SET
        xp = ?,
        level = ?,
        discovered_count = ?
      WHERE user_id = ?
    `).run(data.xp || 0, level, discoveredCount, req.userId);

    res.json({ success: true });
  } catch (err) {
    console.error("Save progress error:", err);
    res.status(500).json({ error: "خطأ في حفظ التقدّم" });
  }
});

// ============================================================
//  لوحة الصدارة (Leaderboard)
// ============================================================

app.get("/api/leaderboard", (req, res) => {
  const top = db.prepare(`
    SELECT username, xp, level, discovered_count
    FROM leaderboard
    ORDER BY xp DESC
    LIMIT 50
  `).all();
  res.json(top);
});

// ============================================================
//  دوال مساعدة
// ============================================================

function computeLevel(xp) {
  const levels = [
    { level: 1, min: 0 },
    { level: 2, min: 100 },
    { level: 3, min: 300 },
    { level: 4, min: 600 },
    { level: 5, min: 1000 },
    { level: 6, min: 2000 },
  ];
  let level = 1;
  for (const l of levels) {
    if (xp >= l.min) level = l.level;
  }
  return level;
}

// ============================================================
//  تشغيل الخادم
// ============================================================

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🧪 خادم مختبر الكيمياء يعمل على المنفذ ${PORT}`);
  console.log(`📊 لوحة الصدارة: http://localhost:${PORT}/api/leaderboard`);
});
