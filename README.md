# ESS Portal — Employee Self Service

A full-stack Employee Self Service portal built with Angular 21 and Angular Material, featuring JWT authentication, route guards, lazy loading, and an AI-powered HR Policy chatbot.

## 🚀 Live Demo
> Coming soon — GitHub Pages deployment

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 21, Angular Material |
| Auth | JWT, HTTP Interceptors |
| Mock API | json-server |
| AI Chatbot | RAG architecture (mock — .NET RAG backend coming soon) |
| Styling | SCSS, Angular Material Theme |

## ✨ Features

- **Login Page** — Reactive Forms with validation, show/hide password
- **Route Guards** — Protected routes using CanActivate, redirects unauthenticated users
- **Dashboard** — Employee profile, leave balance, attendance stats, recent leaves
- **Leave Module** — Apply for leave, view history, cancel pending requests
- **Payslip Viewer** — Month-wise salary breakdown with deductions
- **Attendance Tracker** — Daily attendance table with Present/Absent/Late status
- **HR Policy Chatbot** — AI-powered assistant for HR policy queries (RAG architecture)
- **Lazy Loading** — Each route loads its chunk on demand for better performance
- **HTTP Interceptor** — Automatically attaches Bearer token to all API requests

## 📁 Project Structure

## 🏃 Running Locally

**Prerequisites:** Node.js 20+, Angular CLI 21

```bash
# Clone the repo
git clone https://github.com/VishalSP0313/ess-portal.git
cd ess-portal

# Install dependencies
npm install

# Start mock API (Terminal 1)
json-server src/db.json --port 3001

# Start Angular app (Terminal 2)
ng serve
```

Open `http://localhost:4200` and login with any email and password (6+ characters).

## 🔮 Coming Soon (Days 11-12)

- Real AI integration using RAG architecture
- ASP.NET Core Web API backend
- PostgreSQL + pgvector for semantic search
- OpenAI / Claude API for natural language responses

## 🎯 Angular Concepts Covered

- Standalone components
- Reactive Forms + Validators
- Routing + Lazy Loading
- HTTP Client + Interceptors
- Route Guards (CanActivate)
- Services + Dependency Injection
- RxJS Observables
- Angular Material components
- Change Detection
- Component lifecycle hooks (ngOnInit, ngAfterViewChecked)

## 👨‍💻 Author

**Vishal Prakash**
Full Stack Developer — .NET | Angular | PostgreSQL

[![GitHub](https://img.shields.io/badge/GitHub-VishalSP0313-black?logo=github)](https://github.com/VishalSP0313)