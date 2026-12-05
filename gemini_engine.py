import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("Gemini API key not found in .env file")

client = genai.Client(api_key=API_KEY)

def test_gemini():
    response = client.interactions.create(
        model="gemini-2.5-flash",
        input="Reply with exactly: Privacy Guard AI is connected!"
    )
    return response.output_text

def analyze_privacy_policy(app_name, permissions, policy_text):
    prompt = f"""
    You are Suraksha Sakhi, a digital privacy assistant.

    Analyze the following application information.

    Application name: {app_name}

    Requested permissions:
    {", ".join(permissions)}

    Privacy policy:
    {policy_text}

    Your tasks:
    1. Explain what personal data the policy declares it collects.
    2. Explain how the declared data is used.
    3. Identify declared data sharing with third parties.
    4. Explain data retention practices.
    5. Compare each requested permission with the purposes
       disclosed in the policy.
    6. Identify potential permission-purpose mismatches.
    7. Clearly mention information not disclosed in the policy.
    8. Give practical privacy recommendations.

    Important:
    - Do not claim that a permission alone violates the DPDP Act.
    - Do not invent facts that are absent from the policy.
    - Distinguish disclosed information from unknown information.
    - This is a policy-based assessment, not verification of
      the application's actual behaviour.
    - Use simple English.

    Return a clear, structured report with headings.
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text