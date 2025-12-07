from typing import List


def analyze_ats_and_suggestions(resume_text: str, missing_skills: List[str]) -> List[str]:
    suggestions = []

    text = resume_text or ""
    text_lower = text.lower()

    # Length check
    word_count = len(text.split())
    if word_count < 200:
        suggestions.append(
            "Your resume seems short. Consider adding more details about your experience and impact."
        )
    elif word_count > 900:
        suggestions.append(
            "Your resume is quite long. Consider trimming less relevant details to keep it concise for ATS."
        )

    # Bullet point check
    if "-" not in text and "•" not in text and "*" not in text:
        suggestions.append(
            "Use bullet points (e.g., '-') to list responsibilities and achievements. ATS and recruiters scan bullet points more easily."
        )

    # Contact/info check (very basic)
    if "@" not in text_lower:
        suggestions.append(
            "Make sure your email address is included in the resume header."
        )

    # Action verbs hint
    if not any(word in text_lower for word in ["led", "managed", "developed", "built", "implemented"]):
        suggestions.append(
            "Use strong action verbs like 'built', 'implemented', 'managed', 'led' in your bullet points to highlight impact."
        )

    # Missing skills suggestions
    if missing_skills:
        suggestions.append(
            "Consider adding or highlighting these relevant skills if you have experience with them: "
            + ", ".join(missing_skills)
        )

    # Keyword stuffing warning
    if "skills" in text_lower and text_lower.count("skills") > 10:
        suggestions.append(
            "Avoid over-stuffing keywords. Focus on natural language and real achievements."
        )

    if not suggestions:
        suggestions.append(
            "Your resume looks good from a basic ATS perspective. You can still refine bullet points and impact statements."
        )

    return suggestions
