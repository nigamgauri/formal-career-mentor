<div align="center">

# 🍋 Confusion
### *Your Career BFF is Here*

[![Status](https://img.shields.io/badge/Status-Live-brightgreen.svg?style=for-the-badge)]()
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688.svg?style=for-the-badge&logo=fastapi)]()
[![Python](https://img.shields.io/badge/Python-3.11-3776AB.svg?style=for-the-badge&logo=python&logoColor=white)]()
[![Database](https://img.shields.io/badge/Database-SQLite-003B57.svg?style=for-the-badge&logo=sqlite)]()
[![Design](https://img.shields.io/badge/Design-Stitch_by_Google-FF6B35.svg?style=for-the-badge)]()

**Confusion turns career dread into your next big adventure.**
Meet Lemonie — a 3D AI mentor who tracks your consistency, adapts to your pace, and never lets you fall behind.

[🌐 Live Demo](#) · [📸 Screenshots](#-screenshots) · [🚀 Run Locally](#-run-it-locally) · [🧠 How It Works](#-how-it-works)

</div>

---

## 📸 Screenshots

<div align="center">

### 🏠 Landing Page
![Confusion Landing Page](https://drive.google.com/uc?export=view&id=1DDoXSnbAFqMkVEB7APICxfkbXXyf8WxG)

> *"Your Career BFF is Here 🍋" — Lemonie greets every new user with warmth and zero intimidation.*

---

### 📊 Dashboard
![Confusion Dashboard](https://drive.google.com/uc?export=view&id=1RB4haqaGvEyRjZQMHevfJQBi8qYH6Hyv)

> *Real-time progress rings, streak counters, task cards, and Lemonie cheering you on in the corner.*

</div>

---

## 💡 The Problem I Solved

Most people who leave formal education lose three things overnight — **structure**, **accountability**, and **direction**. Every productivity app either overwhelms you with features or gives you zero guidance.

I built **Confusion** to fix that. It's not a to-do list. It's an adaptive mentor that:
- Assigns you structured weekly tasks based on your goal
- Watches how consistently you complete them
- Escalates its tone when you fall behind
- Automatically reduces your workload when you're struggling
- Celebrates hard when you're on a streak 🔥

---

## ✨ Features

| Feature | What it does |
|---|---|
| 🍋 **Lemonie AI Mentor** | Adaptive mentor that changes tone based on your performance |
| 📊 **Live Dashboard** | Real-time progress ring, streak counter, and weekly missions |
| ✅ **Task Engine** | Weekly tasks auto-generated and difficulty-adjusted per user behaviour |
| 💬 **Mentor Messages** | Colour-coded speech bubbles — green, yellow, or red based on urgency |
| 🏆 **Streak Tracking** | Flame counter that rewards consistency and motivates daily return |
| 💾 **Persistent State** | SQLite database — progress never resets between sessions |
| 🎨 **Curated Cloud UI** | Warm cream palette, glassmorphism cards, 3D lemon mascot throughout |

---

## 🧠 How It Works

```
User Action
    ↓
FastAPI Endpoint
    ↓
Decision Engine (the brain)
    ↓
    ├── New user?          → Generate Plan
    ├── Tasks incomplete?  → Intervene (escalating tone)
    ├── Failing 3x?        → Adaptive Replan (easier tasks)
    └── All done?          → Next Step (advance week)
```

I built the decision engine as a **manual state machine** — it mirrors how LangGraph works (nodes + conditional edges) but written from scratch in pure Python. Every user interaction runs through it.

---

## 🛠️ Tech Stack

```
Frontend   →   HTML5 · Vanilla JS · Tailwind CSS · Lenis · GSAP · AOS
Backend    →   Python · FastAPI · Uvicorn
Database   →   SQLite (fully persistent, zero config)
Design     →   Stitch by Google · Custom "Curated Cloud" design system
Mascot     →   Lemonie 🍋 (appears on every page)
Deployment →   Render (free tier)
```

---

## 🚀 Run It Locally

```bash
# 1. Clone the repo
git clone https://github.com/nigamgauri/formal-career-mentor.git
cd formal-career-mentor

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the server
python main.py

# 4. Open your browser and go to the local server address shown in your terminal
```

---

## 🧪 API Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/` | Health check |
| GET | `/next` | Runs the mentor engine, returns response + state |
| GET | `/complete_task?task=` | Marks a task as complete |
| GET | `/set_goal?goal=` | Updates user goal, resets state |
| GET | `/set_level?level=` | Updates difficulty level |
| GET | `/set_quota?quota=` | Sets weekly task count |

---

## 🧠 What I Learned

- **State machine architecture** — designed a decision engine from scratch that behaves like LangGraph using pure Python conditionals and shared state
- **Adaptive AI logic** — built behavioural tracking that genuinely changes what the system does based on how the user is performing, not just what they input
- **Full product ownership** — designed every screen in Stitch, built the backend in FastAPI, connected them with vanilla JS, and shipped it end to end
- **Custom design systems** — created a cohesive multi-page visual identity from scratch: mascot, colour palette, typography, glassmorphism components, and micro-animations

---

## 📝 Resume Summary

> **Confusion — AI Career Mentorship Platform** — Designed and built a full-stack adaptive mentorship platform using **FastAPI** and **SQLite**, featuring a custom state-machine decision engine with behavioural tracking, dynamic task adaptation, and a fully original design system with animated UI components. Deployed on Render.

---

<div align="center">

**🌐 Live Demo — Coming Soon on Render**

Built with ❤️ and a lot of lemon energy by [Gauri Nigam](https://github.com/nigamgauri)

⭐ Star this repo if you found it interesting!

</div>
