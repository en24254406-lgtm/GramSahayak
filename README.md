# GramSahayak

Web app that helps villagers discover government schemes at their local post office, with an AI-powered scheme recommendation feature.

## Features
- Browse and search government schemes
- AI-based scheme recommendations (Gemini API)
- Admin panel to manage schemes and notifications

## Tech Stack
- **Frontend:** React, Vite
- **Backend:** FastAPI (Python)
- **Database:** MongoDB Atlas
- **AI:** Google Gemini API
- **Deployment:** Tried using [Render / Vercel ], but not deployed yet

## Run Locally
1. Clone the repo: `git clone https://github.com/en24254406-lgtm/PostSahay.git`
2. Backend: `cd backend`, `pip install -r requirements.txt`, then `uvicorn main:app --reload`
3. Frontend: `cd frontend`, `npm install`, then `npm run dev`
4. Create a `.env` file with `MONGODB_URI` and `GEMINI_API_KEY`

## Live Demo
Not hosted

## Author
Vedika Amol Gurav
