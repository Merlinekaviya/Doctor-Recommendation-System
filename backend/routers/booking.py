from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class BookingRequest(BaseModel):
    doctor_id: int
    patient_name: str
    symptoms: str
    slot: str = "10:00 AM"

@router.post("/")
async def book_appointment(request: BookingRequest):
    return {
        "success": True,
        "booking_id": f"BK{request.doctor_id}001",
        "message": f"Appointment booked successfully for {request.patient_name}",
        "slot": request.slot
    }