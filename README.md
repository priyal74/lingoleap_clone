# LingoLeap — fresh starter project

An original language-learning web app prototype inspired by common bite-sized learning patterns. It is not affiliated with Duolingo and does not use Duolingo's proprietary source code, branding, characters, or course content.

## Structure
- `frontend/`: Next.js 14, React, TypeScript app
- `backend/`: FastAPI health and course-list API starter

## Run frontend
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:3000.

## Run backend (optional)
Open another terminal:
```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

## Included prototype flows
- Landing page
- Demo signup flow
- Language selection (18 options)
- Self-assessed starting level and daily goal
- Learning dashboard
- Ten-question lesson with choice feedback and browser text-to-speech
- Lesson completion and local browser progress

## Prototype limitations
Authentication is a browser-only demo, progress uses localStorage, and the course content is starter vocabulary rather than a complete expert-authored curriculum. Leaderboard, friends, subscriptions, and persistent server-side learner accounts are not implemented yet. Speech availability depends on the browser/device voices installed.
