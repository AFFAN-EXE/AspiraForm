# AspiraForm

A multi-step feedback form for [AspiraSys](https://www.aspirasys.com) sessions. Participants share their details and session experience, then receive access to the Prompting Mastery Kit and an AI tools PDF guide.

## Features

- Five-step wizard with a progress bar and step indicators
- About AspiraSys intro, including internship programs and contact details
- Participant details (name, mobile, email, college, year of completion, department)
- Session ratings (overall, content clarity, engagement)
- Learning and relevance questions
- Suggestions, workshop preferences, and course interest
- Success dialog with reward links after submit
- Toast notifications for success and failure

## Tech stack

| Layer | Stack |
| --- | --- |
| Frontend | React 19, React Router, Tailwind CSS, shadcn/ui (Radix), CRACO |
| Backend | FastAPI, Motor (MongoDB) |
| Form submit | Mock API in the frontend (`frontend/src/utils/mockApi.js`) until a real endpoint is wired up |

## Project structure

```
AspiraForm/
├── frontend/                 # React app
│   ├── src/
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── FeedbackForm.jsx
│   │   │   └── ui/
│   │   └── utils/mockApi.js
│   └── package.json
├── backend/                  # FastAPI server
│   ├── server.py
│   └── requirements.txt
└── README.md
```

## Getting started

### Frontend

```bash
cd frontend
yarn install
yarn start
```

The app runs at [http://localhost:3000](http://localhost:3000).

```bash
yarn build   # production build
yarn test    # run tests
```

### Backend

The FastAPI app expects `MONGO_URL` and `DB_NAME` in `backend/.env`.

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
uvicorn server:app --reload
```

API routes are prefixed with `/api`. CORS origins can be set with `CORS_ORIGINS` (comma-separated).

## Form steps

1. **About AspiraSys** — programs, website, address, and rewards teaser
2. **Participant Details** — contact and college information
3. **Session Experience** — ratings for the session
4. **Learning & Relevance** — AI familiarity, takeaways, and confidence
5. **Suggestions & Impact** — improvements, workshops, topics, and course interest

After a successful submit, the dialog unlocks:

- Prompting Mastery Kit: [prompt-play.aspirasys.in](http://prompt-play.aspirasys.in)
- PDF guide with recommended AI tools (email download)

## Notes

Form submission currently uses a mock API with a simulated delay and a 90% success rate. Replace `submitFeedbackForm` in `frontend/src/utils/mockApi.js` with a real backend call when the API is ready.
