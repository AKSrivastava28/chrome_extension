from fastapi import APIRouter
from pydantic import BaseModel

from utils.extract_skills import extract_skills
from utils.compute_score import compute_match_score
from utils.ats_analyzer import analyze_ats_and_suggestions

router = APIRouter(prefix="/api", tags=["match-score"])


class MatchRequest(BaseModel):
    job_description: str
    resume_text: str


@router.post("/match-score")
def match_score(payload: MatchRequest):
    jd_text = payload.job_description or ""
    resume_text = payload.resume_text or ""

    # Extract skills from JD and resume
    jd_skills = extract_skills(jd_text)
    resume_skills = extract_skills(resume_text)

    # Compute overlap score and missing skills
    score, missing_skills = compute_match_score(jd_skills, resume_skills)

    # Basic ATS + wording suggestions
    ats_suggestions = analyze_ats_and_suggestions(resume_text, missing_skills)

    return {
        "score": score,
        "missing_skills": missing_skills,
        "jd_skills": jd_skills,
        "resume_skills": resume_skills,
        "suggestions": ats_suggestions,
    }
