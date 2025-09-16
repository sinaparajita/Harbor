from fastapi import FastAPI, Form
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class MoodEntry(BaseModel):
    text: str
    sentiment: str
    confidence: float
    manual_mood: float
    annotation: Optional[str] = None

mood_history: List[MoodEntry] = []

@app.post("/api/analyze/", response_model=MoodEntry)
async def analyze_mood(
    text: str = Form(...),
    manual_mood: float = Form(...),
    annotation: Optional[str] = Form(None)
):
    # Dummy sentiment analysis: still neutral with confidence 1
    # You can replace it with real sentiment analysis logic here
    entry = MoodEntry(
        text=text,
        sentiment="NEUTRAL",
        confidence=1.0,
        manual_mood=manual_mood,
        annotation=annotation
    )
    mood_history.append(entry)
    return entry

@app.get("/api/mood_history/", response_model=List[MoodEntry])
def get_mood_history():
    return mood_history
