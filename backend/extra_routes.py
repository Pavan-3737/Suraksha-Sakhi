
from fastapi import APIRouter
from pydantic import BaseModel

from gemini_engine import analyze_privacy_policy
from backend.services.risk_engine import analyze_risk
from backend.services.report_builder import build_privacy_report, report_to_text
from backend.services.alternatives import recommend_alternatives
from backend.services.translator import translate_report
from backend.services.rights_assistant import (
    get_permission_guidance,
    create_consent_withdrawal_draft,
    create_data_erasure_draft
)

router = APIRouter()


class FullAnalysisRequest(BaseModel):
    app_name: str
    permissions: list[str]
    policy_text: str


class TranslationRequest(BaseModel):
    report_text: str
    language: str


class PermissionRequest(BaseModel):
    permission: str


class ConsentRequest(BaseModel):
    app_name: str
    user_name: str


class ErasureRequest(BaseModel):
    app_name: str
    user_name: str
    email: str


@router.post("/analyze-full")
def analyze_full(request: FullAnalysisRequest):
    assessment = analyze_privacy_policy(
        request.app_name,
        request.permissions,
        request.policy_text
    )

    risk_result = analyze_risk(
        request.app_name,
        request.permissions,
        request.policy_text,
        assessment
    )

    report = build_privacy_report(
        request.app_name,
        risk_result,
        assessment
    )

    return {
        "report": report,
        "report_text": report_to_text(report),
        "risk": risk_result,
        "alternatives": recommend_alternatives(request.app_name)
    }


@router.post("/translate")
def translate(request: TranslationRequest):
    translated = translate_report(
        request.report_text,
        request.language
    )

    return {"translated_report": translated}


@router.post("/rights/permission-guidance")
def permission_guidance(request: PermissionRequest):
    return {
        "guidance": get_permission_guidance(request.permission)
    }


@router.post("/rights/consent-withdrawal")
def consent_withdrawal(request: ConsentRequest):
    return {
        "draft": create_consent_withdrawal_draft(
            request.app_name,
            request.user_name
        )
    }


@router.post("/rights/data-erasure")
def data_erasure(request: ErasureRequest):
    return {
        "draft": create_data_erasure_draft(
            request.app_name,
            request.user_name,
            request.email
        )
    }
