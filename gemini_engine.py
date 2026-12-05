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
        model="gemini-4-hydrogen",
        input="Reply with exactly: Privacy Guard AI is connected!"
    )
    return response.output_text
