# Symptom-Aware Doctor Recommendation System

AI-powered healthcare guidance — symptom analysis, diagnostic roadmap generation, and location-aware doctor recommendation.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, TailwindCSS 3, React Query v5 |
| Backend | FastAPI 0.110, Python 3.12, SQLAlchemy 2 |
| AI / NLP | Claude Sonnet 4 (Anthropic), Bio_ClinicalBERT |
| Database | PostgreSQL 16, Redis 7 |
| Maps | Leaflet.js + Google Maps API |
| Notifications | Twilio SMS |
| Deployment | Docker, Vercel (frontend), Railway (backend) |

## Quick Start

### 1. Clone and configure
```bash
git clone <your-repo-url>
cd symptom-doctor-app
cp .env.example .env
# Fill in your API keys in .env
```

### 2. Run with Docker
```bash
docker-compose up --build
```

- Frontend: http://localhost:5173  
- Backend API: http://localhost:8000  
- API Docs: http://localhost:8000/docs  

### 3. Run without Docker (dev mode)

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/symptom/analyze | Send symptoms → get AI roadmap |
| GET | /api/doctors | Get nearby doctors by specialty |
| POST | /api/booking | Book an appointment |
| POST | /api/auth/register | Create user account |
| POST | /api/auth/login | Login, get JWT token |

## Project Structure

```
symptom-doctor-app/
├── frontend/          # React 18 + Vite app
│   └── src/
│       ├── components/    # SymptomInput, DiagnosticRoadmap, DoctorCard
│       ├── pages/         # Home, Results, DoctorProfile
│       ├── api/           # Axios API functions
│       ├── hooks/         # useSymptomAnalysis, useGeolocation
│       └── store/         # Zustand global state
└── backend/           # FastAPI Python app
    ├── routers/       # symptom, doctors, booking, auth
    ├── services/      # claude_service, nlp_service, location_service
    ├── models/        # SQLAlchemy ORM models
    ├── schemas/       # Pydantic request/response schemas
    └── core/          # config, database, security
```

## Environment Variables

See `.env.example` for all required variables including:
- `ANTHROPIC_API_KEY` — Claude AI access
- `DATABASE_URL` — PostgreSQL connection
- `GOOGLE_MAPS_API_KEY` — Location services
- `JWT_SECRET` — Auth token signing
