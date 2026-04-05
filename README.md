# 🌱 Campus Carbon Footprint Tracker

A **hackathon-ready** full-stack web application to help universities track, reduce, and gamify carbon emissions.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org) (v16 or higher)
- MongoDB (optional — app works without it using mock data)

### 1. Install & Run

```bash
cd server
npm install
npm start
```

Then open your browser to: **http://localhost:5000**

### 2. Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | `ashish@campus.edu` | `password123` |
| Admin | `admin@campus.edu` | `password123` |

---

## 📂 Project Structure

```
campus-carbon-tracker/
├── server/                    # Node.js + Express backend
│   ├── server.js              # Entry point
│   ├── config/db.js           # MongoDB connection (with fallback)
│   ├── models/                # Mongoose models
│   │   ├── User.js
│   │   ├── Activity.js
│   │   ├── Reward.js
│   │   └── Challenge.js
│   ├── routes/                # REST API routes
│   │   ├── auth.js            # POST /api/auth/login|register
│   │   ├── dashboard.js       # GET /api/dashboard
│   │   ├── leaderboard.js     # GET /api/leaderboard
│   │   ├── rewards.js         # GET /api/rewards, POST /api/rewards/redeem
│   │   ├── insights.js        # GET /api/insights
│   │   └── admin.js           # GET /api/admin/analytics|users
│   ├── middleware/auth.js     # JWT verification
│   ├── seed/seedData.js       # Mock data (10+ users, activities, rewards)
│   └── package.json
│
└── client/                    # Static frontend
    ├── index.html             # 🏠 Landing page
    ├── login.html             # 🔐 Login/Signup (split-screen)
    ├── dashboard.html         # 📊 Main dashboard
    ├── leaderboard.html       # 🏆 Leaderboard
    ├── rewards.html           # 🎁 Rewards store
    ├── insights.html          # 📍 Campus insights
    ├── profile.html           # 👤 User profile
    ├── admin.html             # 🔧 Admin panel
    ├── css/
    │   ├── variables.css      # Design tokens
    │   ├── global.css         # Base styles + animations
    │   ├── sidebar.css        # Sidebar + navbar
    │   ├── landing.css        # Landing page
    │   └── dashboard.css      # Dashboard specific
    └── js/
        ├── api.js             # Fetch wrapper + auth helpers
        ├── auth.js            # Login/signup logic
        ├── dashboard.js       # Charts + tree avatar
        ├── leaderboard.js     # Rankings logic
        ├── rewards.js         # Redeem system
        ├── insights.js        # Heatmap + charts
        ├── profile.js         # Carbon calculator
        ├── admin.js           # Admin analytics
        └── dark-mode.js       # Dark/light toggle
```

---

## 🌐 Pages & Features

| Page | URL | Features |
|------|-----|----------|
| Landing | `/` | Hero, features, how-it-works, badges |
| Login | `/login.html` | Split-screen auth, demo credentials |
| Dashboard | `/dashboard.html` | Stat cards, line+donut charts, tree avatar, activity feed |
| Leaderboard | `/leaderboard.html` | Dorm/Dept/Individual rankings, live update simulation |
| Rewards | `/rewards.html` | Eco-credits store, redeem modal, badge showcase |
| Insights | `/insights.html` | GitHub-style heatmap, hotspots, stacked bar chart, QR simulation |
| Profile | `/profile.html` | User stats, badge grid, carbon calculator tool |
| Admin | `/admin.html` | Analytics, user table, challenge creator, CSV export |

---

## 🎨 Design System

- **Colors:** Eco Green (`#2ECC71`), Dark BG (`#0F172A`), Accent Gold (`#F1C40F`)
- **Fonts:** Poppins (headings), Inter (body)
- **Theme:** Dark mode by default, light mode toggle
- **Components:** Glassmorphism cards, animated progress bars, Chart.js graphs

---

## 🗄️ API Endpoints

```
POST /api/auth/register         — Create new student account
POST /api/auth/login            — Login, returns JWT
GET  /api/dashboard             — Personal stats + chart data
POST /api/dashboard/activity    — Log a new activity
GET  /api/leaderboard?filter=   — Rankings (dorm/department)
GET  /api/rewards               — Available rewards
POST /api/rewards/redeem/:id    — Redeem a reward
GET  /api/insights              — Campus-level analytics
GET  /api/admin/analytics       — Admin analytics (admin only)
GET  /api/admin/users           — All users (admin only)
POST /api/admin/challenge       — Create challenge (admin only)
```

---

## 🏆 Gamification Features

- **Eco-Credits** — Earned per green action
- **Streak Tracking** — Consecutive green days
- **Badges** — Zero-Waste Warrior, Green Commuter, Energy Saver, Plant Power, Recycling Champion
- **Leaderboard** — Dorm vs Dorm + Dept vs Dept + Individual
- **Weekly Challenges** — Daily/weekly/special events
- **Tree Avatar** — Grows from seedling to Ancient Oak based on eco-score
- **Double Credits** — Smart notifications during campus energy spikes

---

## 📱 Mobile Support

Fully responsive. Sidebar collapses to hamburger menu on mobile.

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express 4.x |
| Auth | JWT + bcryptjs |
| Database | MongoDB (Mongoose) — with JSON fallback |
| Frontend | Vanilla HTML, CSS, JavaScript |
| Charts | Chart.js 4.x |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts (Poppins + Inter) |
