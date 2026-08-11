from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.claude_service import analyze_symptom

router = APIRouter()


class SymptomRequest(BaseModel):
    symptoms: str
    user_id: str | None = None


class RoadmapResponse(BaseModel):
    emergency: bool
    emergency_reason: str
    primary_specialty: str
    possible_causes: list[dict]
    roadmap: list[dict]
    lifestyle_tips: list[str]


@router.post("/analyze", response_model=RoadmapResponse)
async def analyze(request: SymptomRequest):
    if not request.symptoms.strip():
        raise HTTPException(status_code=400, detail="Symptoms cannot be empty")

    try:
        result = await analyze_symptom(request.symptoms)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI analysis failed: {str(e)}")
