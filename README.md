# منصة التعليم الفردي الذكية — Smart IEP Platform

نظام متكامل ومدعوم بالذكاء الاصطناعي لإنشاء وإدارة الخطط التربوية الفردية للمدارس والمراكز التعليمية في الإمارات ودول الخليج.

---

## 🚀 التشغيل السريع

### المتطلبات
- Node.js 18+ 
- npm أو yarn أو pnpm

### الخطوات

```bash
# 1. نسخ المستودع أو فك ضغط الملف
cd smart-iep

# 2. تثبيت الحزم
npm install

# 3. نسخ متغيرات البيئة
cp .env.example .env.local
# ثم افتح .env.local وأضف مفاتيح API

# 4. تشغيل الخادم التطويري
npm run dev

# 5. افتح المتصفح على
# http://localhost:3000
```

---

## 🤖 ربط الذكاء الاصطناعي

### Google Gemini (مُوصى به — مجاني للبداية)
1. اذهب إلى https://makersuite.google.com/app/apikey
2. أنشئ مفتاح API مجاني
3. أضفه في `.env.local`:
   ```
   NEXT_PUBLIC_GEMINI_KEY=AIza...
   ```

### OpenAI GPT-4
1. اذهب إلى https://platform.openai.com/api-keys
2. أنشئ مفتاح API
3. أضفه في `.env.local`:
   ```
   NEXT_PUBLIC_OPENAI_KEY=sk-...
   ```

> بدون مفاتيح API، تعمل المنصة بنماذج مدمجة عالية الجودة باللغة العربية.

---

## 📱 الدعم على الأجهزة

| الجهاز | الدعم |
|--------|-------|
| 🖥 سطح المكتب | ✅ كامل |
| 📱 iOS (Safari) | ✅ PWA قابل للتثبيت |
| 🤖 Android (Chrome) | ✅ PWA قابل للتثبيت |
| 📱 الهواتف (عام) | ✅ تصميم متجاوب |

### تثبيت كتطبيق على iOS:
1. افتح المنصة في Safari
2. اضغط زر "مشاركة" ← "إضافة للشاشة الرئيسية"

### تثبيت على Android:
1. افتح في Chrome
2. اضغط "إضافة للشاشة الرئيسية" من القائمة

---

## 🌐 النشر على Vercel (مجاني)

```bash
# 1. ثبّت Vercel CLI
npm i -g vercel

# 2. انشر
vercel

# 3. أضف متغيرات البيئة في لوحة تحكم Vercel:
#    Settings > Environment Variables
```

### النشر على Netlify:
```bash
npm run build
# ارفع مجلد .next على Netlify
```

---

## 🏗 هيكل المشروع

```
smart-iep/
├── app/                    # صفحات Next.js App Router
│   ├── page.tsx            # لوحة التحكم
│   ├── students/           # إدارة الطلاب
│   ├── iep/                # الخطط التربوية
│   ├── ai/                 # مساعد الذكاء الاصطناعي
│   ├── reports/            # التقارير والتحليلات
│   ├── notifications/      # مركز الإشعارات
│   ├── parent/             # بوابة ولي الأمر
│   ├── settings/           # الإعدادات
│   ├── layout.tsx          # التخطيط الجذر
│   └── shell.tsx           # Shell مع الشريط الجانبي
├── components/
│   ├── layout/             # Sidebar, Topbar
│   ├── ui/                 # مكونات واجهة مشتركة
│   ├── students/           # مكونات الطلاب
│   └── ai/                 # مكونات الذكاء الاصطناعي
├── lib/
│   ├── data.ts             # البيانات والأنواع
│   └── store.ts            # Zustand state management
├── styles/
│   └── globals.css         # CSS عالمي مع RTL
├── public/
│   └── manifest.json       # PWA manifest
├── .env.example            # نموذج متغيرات البيئة
└── README.md
```

---

## 🔧 الوظائف الرئيسية

| الوظيفة | الوصف |
|---------|-------|
| لوحة التحكم | إحصاءات شاملة ورسوم بيانية |
| إدارة الطلاب | عرض شبكي وجدول، بحث وفلترة |
| الخطط التربوية | إنشاء وعرض IEPs بالأهداف والتقدم |
| الذكاء الاصطناعي | توليد أهداف SMART والاستراتيجيات |
| التقارير | رسوم بيانية وتصدير PDF/Word |
| الإشعارات | تنبيهات المراجعات والأهداف |
| بوابة ولي الأمر | متابعة التقدم بصيغة مبسطة |
| الإعدادات | ربط AI, مظهر, أمان |

---

## 📋 إضافة قاعدة بيانات (اختياري)

### Supabase (مقترح للإنتاج)

```bash
npm install @supabase/supabase-js
```

```sql
-- إنشاء جداول Supabase
CREATE TABLE students (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  grade TEXT,
  category TEXT,
  diagnosis TEXT,
  strengths TEXT,
  challenges TEXT,
  teacher TEXT,
  progress INTEGER DEFAULT 0,
  status TEXT DEFAULT 'نشط',
  next_review DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE iep_goals (
  id SERIAL PRIMARY KEY,
  student_id TEXT REFERENCES students(id),
  text TEXT NOT NULL,
  criteria TEXT,
  timeline TEXT,
  staff TEXT,
  progress INTEGER DEFAULT 0,
  category TEXT,
  status TEXT DEFAULT 'نشط',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 🔒 الأمان والخصوصية

- بيانات الطلاب محمية محلياً عبر Zustand persist
- لا يتم إرسال بيانات حساسة لخوادم خارجية
- مفاتيح API محفوظة في `.env.local` غير مُرفوعة لـ Git
- للإنتاج: استخدم Supabase Row Level Security (RLS)

---

## 📞 الدعم والتطوير

هذه المنصة مبنية بـ:
- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS** (RTL optimized)
- **Zustand** (State Management)
- **Recharts** (Data Visualization)
- **Google Gemini / OpenAI** (AI Engine)

---

*منصة التعليم الفردي الذكية — Smart IEP Platform v1.0.0*
*مصممة للمدارس والمراكز التعليمية في الإمارات العربية المتحدة ودول الخليج*
