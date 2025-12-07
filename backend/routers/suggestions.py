from fastapi import APIRouter
from pydantic import BaseModel

from utils.extract_skills import extract_skills
from utils.ats_analyzer import analyze_ats_and_suggestions

router = APIRouter(prefix="/api", tags=["suggestions"])


class SuggestionRequest(BaseModel):
    job_description: str
    resume_text: str


@router.post("/suggestions")
def generate_suggestions(payload: SuggestionRequest):
    jd_text = payload.job_description or ""
    resume_text = payload.resume_text or ""

    jd_skills = extract_skills(jd_text)
    resume_skills = extract_skills(resume_text)

    missing_skills = [s for s in jd_skills if s not in resume_skills]

    ats_suggestions = analyze_ats_and_suggestions(resume_text, missing_skills)

    return {
        "missing_skills": missing_skills,
        "suggestions": ats_suggestions,
    }
