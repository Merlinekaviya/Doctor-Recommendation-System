from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_doctors(specialty: str = "", lat: float = 0, lng: float = 0):
    # Placeholder - returns dummy doctors for now
    return [
        {
            "id": 1,
            "name": "Dr. Priya Sharma",
            "specialty": specialty or "General Physician",
            "rating": 4.8,
            "distance": "1.2 km",
            "available": True,
            "phone": "+91 98765 43210"
        },
        {
            "id": 2,
            "name": "Dr. Rajesh Kumar",
            "specialty": specialty or "General Physician",
            "rating": 4.5,
            "distance": "2.4 km",
            "available": True,
            "phone": "+91 87654 32109"
        },
        {
            "id": 3,
            "name": "Dr. Meena Iyer",
            "specialty": specialty or "General Physician",
            "rating": 4.9,
            "distance": "3.1 km",
            "available": False,
            "phone": "+91 76543 21098"
        }
    ]