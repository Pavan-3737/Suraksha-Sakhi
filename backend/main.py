
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from gemini_engine import analyze_privacy_policy

app = FastAPI(title="Suraksha Sakhi API")

# Allow the React frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalysisRequest(BaseModel):
    app_name: str
    permissions: list[str]
    policy_text: str


@app.get("/")
def home():
    return {
        "message": "Suraksha Sakhi backend is running!"
    }


@app.post("/analyze")
def analyze(request: AnalysisRequest):
    try:
        report = analyze_privacy_policy(
            request.app_name,
            request.permissions,
            request.policy_text
        )

        return {
            "app_name": request.app_name,
            "report": report
        }

    except Exception as error:
        return {
            "error": str(error)
        }
