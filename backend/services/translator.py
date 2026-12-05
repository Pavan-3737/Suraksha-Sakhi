
from gemini_engine import client


SUPPORTED_LANGUAGES = {
    "English": "English",
    "Hindi": "Hindi",
    "Kannada": "Kannada",
    "Telugu": "Telugu",
    "Tamil": "Tamil",
    "Malayalam": "Malayalam"
}


def translate_report(report_text, language):
    if language not in SUPPORTED_LANGUAGES:
        raise ValueError("Unsupported language selected")

    if language == "English":
        return report_text

    language_name = SUPPORTED_LANGUAGES[language]

    prompt = f"""
    You are a professional translator for Suraksha Sakhi.

    Translate the following privacy report into {language_name}.

    Rules:
    1. Preserve the original meaning.
    2. Do not add new information.
    3. Do not remove important warnings or recommendations.
    4. Keep app names, technical terms, numbers and risk scores accurate.
    5. Use simple, easy-to-understand language.
    6. Keep the headings and structure.

    Privacy report:

    {report_text}
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text
