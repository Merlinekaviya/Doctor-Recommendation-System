import json
from groq import Groq
from core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)

SYSTEM_PROMPT = """You are a medical triage assistant. When given patient symptoms, return ONLY a JSON object with no extra text, no markdown, no code fences.

Return exactly this structure:
{
  "emergency": false,
  "emergency_reason": "",
  "primary_specialty": "General Physician",
  "possible_causes": [
    {"cause": "Common Cold", "likelihood": "High", "specialty": "General Physician"}
  ],
  "roadmap": [
    {"step": 1, "doctor_type": "General Physician", "reason": "Initial assessment", "urgency": "Within 24 hours"}
  ],
  "lifestyle_tips": ["Rest well", "Stay hydrated"]
}"""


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