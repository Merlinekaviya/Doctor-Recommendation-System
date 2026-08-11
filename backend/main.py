from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings
from routers import symptom, doctors, booking, auth

app = FastAPI(
    title="Symptom-Aware Doctor Recommendation API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router,    prefix="/api/auth",    tags=["Auth"])
app.include_router(symptom.router, prefix="/api/symptom", tags=["Symptom"])
app.include_router(doctors.router, prefix="/api/doctors", tags=["Doctors"])
app.include_router(booking.router, prefix="/api/booking", tags=["Booking"])

@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}