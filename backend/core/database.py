import json
from groq import Groq
from core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)

SYSTEM_PROMPT = """
You are a medical triage assistant. When given a patient's symptoms, you must:
1. Identify all possible medical causes (up to 3)
2. Determine the correct specialist type to consult first
3. Generate a step-by-step diagnostic consultation roadmap

CRITICAL RULES:
- Always recommend emergency services (ER) if symptoms suggest heart attack, stroke, severe bleeding, or difficulty breathing
- Never diagnose, only recommend which type of doctor to see and in what order
- Return ONLY valid JSON, no extra text, no markdown, no code fences

Return this exact JSON structure:
{
  "emergency": false,
  "emergency_reason": "",
  "primary_specialty": "General Physician",
  "possible_causes": [
    {"cause": "Common Cold", "likelihood": "High", "specialty": "General Physician"},
    {"cause": "Sinusitis", "likelihood": "Medium", "specialty": "ENT Specialist"}
  ],
  "roadmap": [
    {"step": 1, "doctor_type": "General Physician", "reason": "Initial assessment", "urgency": "Within 24 hours"},
    {"step": 2, "doctor_type": "ENT Specialist", "reason": "If sinus involvement suspected", "urgency": "Within 1 week"}
  ],
  "lifestyle_tips": ["Rest well", "Stay hydrated"]
}
"""


async def analyze_symptom(symptom_text: str) -> dict:
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Patient symptoms: {symptom_text}"}
        ],
        temperature=0.3,
        max_tokens=1024,
    )

    raw = response.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw)