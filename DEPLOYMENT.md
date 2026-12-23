# 🚀 دليل النشر الكامل — Chemistry Lab Deployment Guide

هذا الدليل يشرح كيف تنشر الموقع للعامة + ترفع الكود على GitHub + تشغّل الخادم السحابي.

---

## 📦 البنية الكاملة للمشروع

```
chemlab/
├── src/                    # الواجهة الأمامية (React)
├── server/                 # الخادم السحابي (Express + SQLite)
│   ├── src/
│   │   └── index.js        # كود الخادم
│   ├── data/               # قاعدة البيانات (تُنشأ تلقائيًا)
│   └── package.json
├── dist/                   # ملفات الإنتاج المبنية (بعد npm run build)
├── .gitignore
├── vercel.json             # إعداد النشر على Vercel
├── .env.example            # مثال على متغيرات البيئة
└── README.md
```

---

## ١️⃣ رفع الكود على GitHub

### الخطوات:

```bash
# 1. ادخل مجلد المشروع
cd chemlab

# 2. ابدأ مستودع git
git init
git add .
git commit -m "🧪 مختبر الكيمياء التفاعلي - النسخة الكاملة"

# 3. أنشئ مستودع على GitHub.com (مجاني)
#    اذهب إلى: https://github.com/new
#    اسم المستودع: chemlab
#    اختر: Public (عام)

# 4. اربط المستودع المحلي بـ GitHub
git remote add origin https://github.com/USERNAME/chemlab.git
git branch -M main
git push -u origin main
```

> استبدل `USERNAME` باسم حسابك على GitHub.

**النتيجة**: كودك محفوظ على GitHub مع كل التحديثات المستقبلية.

---

## ٢️⃣ نشر الواجهة الأمامية (Frontend)

### الخيار أ: Vercel (الأسهل والأسرع) ⭐ موصى به

1. اذهب إلى https://vercel.com وسجّل حسابًا (مجاني)
2. اضغط **"New Project"**
3. اربط حساب GitHub واختر مستودع `chemlab`
4. الإعدادات تُكشف تلقائيًا من `vercel.json`:
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. اضغط **"Deploy"**

**النتيجة**: موقعك يعمل على `https://chemlab-USERNAME.vercel.app` خلال ثوانٍ!

### الخيار ب: Netlify

1. اذهب إلى https://netlify.com
2. اسحب مجلد `dist/` بعد بنائه إلى لوحة Netlify
3. أو اربط مستودع GitHub:
   - Build command: `npm run build`
   - Publish directory: `dist`

### الخيار ج: GitHub Pages

```bash
# بعد بناء المشروع
npm run build

# ثبّت أداة النشر
npm install -D gh-pages

# أضف لـ package.json في scripts:
#   "deploy": "gh-pages -d dist"

# انشر
npm run deploy
```

**النتيجة**: موقعك على `https://USERNAME.github.io/chemlab/`

> ⚠️ ملاحظة: GitHub Pages لا يدعم الخادم السحابي، فقط الواجهة. للحسابات استخدم Vercel أو Railway.

---

## ٣️⃣ تشغيل الخادم السحابي (Backend)

### الخيار أ: Railway (موصى به) ⭐

1. اذهب إلى https://railway.app
2. **"New Project" → "Deploy from GitHub repo"**
3. اختر مستودع `chemlab`
4. اضبط:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `node src/index.js`
5. أضف متغير البيئة:
   - `JWT_SECRET` = (كلمة سر عشوائية طويلة)
6. اضغط **"Deploy"**

**النتيجة**: خادمك على `https://chemlab-api.up.railway.app`

### الخيار ب: Render

1. اذهب إلى https://render.com
2. **"New +" → "Web Service"**
3. اربط مستودع GitHub
4. الإعدادات:
   - Root: `server`
   - Build: `npm install`
   - Start: `node src/index.js`
5. أضف متغير بيئة `JWT_SECRET`

### الخيار ج: تشغيل محلي (للتطوير)

```bash
cd server
npm install
npm start
# الخادم يعمل على http://localhost:3001
```

---

## ٤️⃣ ربط الواجهة بالخادم السحابي

بعد نشر الخادم، عدّل ملف `.env` في مجلد المشروع الرئيسي:

```bash
# أنشئ ملف .env في جذر المشروع
echo 'VITE_API_URL=https://chemlab-api.up.railway.app' > .env
```

ثم أعد بناء الواجهة ونشرها:

```bash
npm run build
# Vercel ينشر تلقائيًا عند git push
git add .
git commit -m "ربط الخادم السحابي"
git push
```

---

## ✅ قائمة التحقق النهائية

- [ ] الكود مرفوع على GitHub
- [ ] الواجهة منشورة على Vercel/Netlify/GitHub Pages
- [ ] الخادم يعمل على Railway/Render
- [ ] ملف `.env` يربط الواجهة بالخادم
- [ ] اختبار: أنشئ حساب، احفظ تقدّم، سجّل خروج، سجّل دخول، تأكد أن التقدّم باقي
- [ ] اختبر لوحة الصدارة

---

## 🔧 استكشاف الأخطاء

| المشكلة | الحل |
|---|---|
| "تعذّر الاتصال بالخادم" | تأكد أن `VITE_API_URL` صحيح والخادم يعمل |
| CORS error | الخادم مفعّل فيه CORS لكل المنابع |
| التقدّم لا يُحفظ | تأكد أنك مسجّل دخول وضغطت "رفع للسحابة" |
| الموقع لا يعمل | تأكد أن `npm run build` ينجح بدون أخطاء |

---

## 💡 ملاحظات

- **التقدّم المحلي** (localStorage) يعمل دائمًا حتى بدون خادم
- **التقدّم السحابي** يتطلب حسابًا — لكنه اختياري وليس إجباريًا
- قاعدة بيانات SQLite تُكفي لآلاف المستخدمين — للنطاق الأكبر بدّل إلى PostgreSQL
- كل شيء مجاني في البداية (Vercel + Railway tier مجاني)
