import json
import os
import re
from typing import List

# Load skills from JSON
BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # backend/
DATA_PATH = os.path.join(BASE_DIR, "data", "skills_list.json")

with open(DATA_PATH, "r", encoding="utf-8") as f:
    SKILL_LIST = json.load(f)


def normalize_text(text: str) -> str:
    return re.sub(r"\s+", " ", text.lower())


def extract_skills(text: str) -> List[str]:
    """
    Very simple skill extractor: looks for known skills
    from skills_list.json inside the given text.
    """
    text_norm = normalize_text(text)
    found = []

    for skill in SKILL_LIST:
        skill_norm = skill.lower()
        # basic substring check
        if skill_norm in text_norm:
            found.append(skill)

    # remove duplicates while preserving order
    seen = set()
    unique_found = []
    for s in found:
        if s not in seen:
            seen.add(s)
            unique_found.append(s)

    return unique_found
