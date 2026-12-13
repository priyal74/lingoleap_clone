# LingoLeap — Duolingo-inspired Full-Stack Learning App

A learning-platform prototype built for the Duolingo Web App internship assignment.

## Stack
- Frontend: Next.js 14, React 18, TypeScript
- Styling: custom responsive CSS (no UI framework required)
- Backend: Python 3.10+, FastAPI, SQLAlchemy
- Database: SQLite (created automatically)

## Features
- Learning path with completed, current, and locked lessons
- Five exercise formats: multiple choice, translation, fill-in-the-blank, typing, and matching
- Lesson progress, instant feedback, hearts, XP rewards, streak and daily goal
- Profile, leaderboard, practice/refill and settings views
- Persistent learner state and lesson completion in SQLite
- Selectable Spanish, French, German, Japanese and Korean demo courses with language-specific exercises and speech playback
- Green correct-answer and red incorrect-answer feedback with Continue / Try again controls
- Seeded course progress and leaderboard
- Responsive desktop/tablet/mobile layout

## Project structure
```text
lingoleap-internship/
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── package.json
│   ├── next.config.js
│   └── tsconfig.json
└── backend/
    ├── main.py
    ├── requirements.txt
    └── .env.example
```

## Run locally (Windows PowerShell)

### 1. Backend
Open a terminal in the project root:
```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

### 2. Frontend
Open a **second** terminal in the project root:
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

> Keep both terminals running. If your terminal starts in the outer extracted folder, run
> `cd .\lingoleap-internship` first (depending on the folder name created by Windows extraction).

## API overview
- `GET /api/health` — health check
- `GET /api/state` — learner state, units, lessons and leaderboard
- `GET /api/lesson/{lesson_id}` — exercise sequence
- `POST /api/answer` — validate and record an answer, update hearts
- `POST /api/complete-lesson` — award XP and mark lesson complete
- `POST /api/practice` — refill hearts through practice
- `GET /api/leaderboard` — leaderboard rows
- `GET /api/profile` — learner profile statistics

## Database
SQLite database file `backend/lingoleap.db` is generated on first backend startup.
Tables:
- `learner`: XP, streak, hearts, gems, daily XP and last activity date
- `unit`: course units
- `lesson`: ordered lessons, status and XP reward
- `exercise`: exercise prompt, type, options, answer and explanation
- `lesson_completion`: completed lesson history

## Notes and assumptions
- Demo learner is preselected as Priyal; authentication is intentionally mocked as permitted by the brief.
- Spanish is the seeded course; additional languages and speech recognition are future enhancements.
- XP, gems and leaderboard values are seeded demo data.
- The app is an original implementation inspired by common language-learning patterns, not a copy of Duolingo source code or assets.
- For an internship submission, review and understand the code, run the test flow, customize the learner/course content, and deploy both services before sharing.
