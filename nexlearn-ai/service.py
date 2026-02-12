"""
NEXLEARN Agent Service — FastAPI Bridge
Exposes CrewAI agents as REST endpoints for the Node.js backend.
Runs on port 8100.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import traceback

app = FastAPI(title="NEXLEARN Agent Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Request/Response Models ---

class OnboardingHintRequest(BaseModel):
    step: str  # 'interests', 'learning_style', 'strengths', 'availability'
    data: dict  # whatever the user has selected so far


class MatchExplainRequest(BaseModel):
    score: int
    shared_subjects: list[str] = []
    style_match: str = ""
    availability_overlap: int = 0


class AgentResponse(BaseModel):
    hint: str
    agent: str
    success: bool


# --- Endpoints ---

@app.get("/health")
def health_check():
    return {"status": "OK", "service": "NEXLEARN Agent Service", "model": "llama3.1:8b"}


@app.post("/api/agent/onboarding-hint", response_model=AgentResponse)
def onboarding_hint(req: OnboardingHintRequest):
    """Trigger the Onboarding Guide Agent to return a clarification question."""
    try:
        from agents.onboarding_agent import get_onboarding_hint
        hint = get_onboarding_hint(step=req.step, data=req.data)
        return AgentResponse(hint=hint, agent="onboarding_guide", success=True)
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/agent/match-explain", response_model=AgentResponse)
def match_explain(req: MatchExplainRequest):
    """Trigger the Match Explainer Agent to return a human-readable explanation."""
    try:
        from agents.match_agent import explain_match
        hint = explain_match(factors={
            "score": req.score,
            "shared_subjects": req.shared_subjects,
            "style_match": req.style_match,
            "availability_overlap": req.availability_overlap,
        })
        return AgentResponse(hint=hint, agent="match_explainer", success=True)
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8100)
