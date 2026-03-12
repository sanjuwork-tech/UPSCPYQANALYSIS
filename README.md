# 🪔 UPSC Prelims PYQ Analysis Dashboard

**By [Approaches to CSE](https://approachestocse.com)** — Powered by the Dual-Track Model

> *"We don't just prepare you for an exam. We prepare you for life."*

---

## 🎯 What Is This?

A precision-engineered **UPSC Civil Services Prelims PYQ Analysis Dashboard** that goes far beyond listing questions. It decodes **what UPSC actually tests** across 12 years (2014–2025) and 1,197 questions — through cognitive skill maps, language trap detection, and subject-wise trend analysis.

## 🧠 Philosophy — The Dual-Track Model

**Approaches to CSE** is built on the **Dual-Track Model** — a revolutionary approach that addresses the elephant in the room: *What if you don't clear UPSC?*

| Track | Purpose |
|-------|---------|
| **शास्त्र (Shastra)** | Deep UPSC preparation with adaptive learning, Knowledge Trees, and spaced repetition |
| **कौशल (Kaushal)** | Parallel skill-building that creates a corporate-ready safety net through the Shadow Resume Engine |

This dashboard is a **शास्त्र (Shastra)** tool — designed to give aspirants an analytical edge by revealing the hidden patterns in UPSC question-setting.

---

## ✨ Features

### 📊 Subject-Wise Statistics
- 8 subject categories with interactive stat cards (Polity, Economy, Geography, History, Environment, Science, Current Affairs, International Relations)
- Click-to-filter by subject, visual distribution bar

### 🔍 Cross-Year Search
- Search across **all 12 years** by theme, diagnosis, or keywords
- Active filter badges with one-click clear

### 🧠 Cognitive Skill Map
- Classifies each question by what UPSC is testing: **Factual Recall**, **Conceptual Understanding**, **Analytical Reasoning**, **Application & Linking**, or **Current Affairs Integration**

### ⚠️ Language Trap Pattern Detection
- Identifies trap types: **Absolute/Extreme Claims**, **Misattribution**, **Scope Confusion**, **Factual Inversion**, **Partial Truth**
- Visual bar chart per year

### 📚 Sub-Topic Ranking
- Top 10 most-tested sub-topics per subject per year

### 📥 DOCX Download
- Download the full analysis for any year as a Word document

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 16** (App Router) |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** |
| Charts | **Recharts** |
| Components | **shadcn/ui** (Radix UI) |
| State | **React Hooks** (`useState`, `useMemo`) |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout with SEO metadata
│   ├── page.tsx              # Main orchestrator page (~220 lines)
│   └── globals.css           # Design tokens + micro-animation CSS
├── components/
│   ├── SubjectStatCards.tsx   # Subject stat cards with hover animation
│   ├── SearchFilterBar.tsx    # Search input + filter badges
│   ├── PYQTable.tsx           # Questions table with sticky header
│   ├── AnalyticsDashboard.tsx # Cognitive/Trap/Sub-topic visualizations
│   └── ui/                   # shadcn/ui primitives
├── data/
│   ├── analysisData.ts       # Year configs, colors, subject names
│   └── questions20XX.ts      # Per-year question banks (2014–2025)
├── lib/
│   ├── pyq-analytics.ts      # Analytics functions & type definitions
│   ├── utils.ts              # Tailwind merge utility
│   └── db.ts                 # Prisma client
└── hooks/
    ├── use-mobile.ts         # Mobile detection hook
    └── use-toast.ts          # Toast notification hook
```

---

## 🌐 Deploy to Vercel

This project is **Vercel-ready** out of the box:

1. Push your code to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js — no configuration needed
4. Click **Deploy**

---

## 👥 Team

Built with 🪔 by the **Approaches to CSE** team — a dedicated group of UPSC aspirants and engineers committed to transforming Civil Services preparation through technology.

---

*शास्त्र × कौशल — Wisdom meets Skill.*
