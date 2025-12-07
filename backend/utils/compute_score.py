from typing import List, Tuple


def compute_match_score(jd_skills: List[str], resume_skills: List[str]) -> Tuple[int, List[str]]:
    """
    Compute simple overlap-based score:
    score = (intersection / jd_skills) * 100
    """
    jd_set = set([s.lower() for s in jd_skills])
    resume_set = set([s.lower() for s in resume_skills])

    if not jd_set:
        return 0, []

    common = jd_set.intersection(resume_set)
    score = int(round(len(common) / len(jd_set) * 100))

    missing = [s for s in jd_skills if s.lower() not in resume_set]

    return score, missing
