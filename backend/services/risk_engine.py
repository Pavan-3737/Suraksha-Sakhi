
import re


def analyze_risk(app_name, permissions, policy_text, gemini_assessment):
    """
    Rule-based indicative privacy risk assessment.

    The score is based on:
    1. Permission-purpose disclosures
    2. Data collection disclosures
    3. Data sharing disclosures
    4. Data retention disclosures

    This assesses the supplied policy, not actual app behaviour.
    """

    policy = policy_text.lower()
    assessment = (gemini_assessment or "").lower()

    findings = []
    score = 0

    permission_keywords = {
        "contacts": ["contact", "address book"],
        "location": ["location", "gps", "geolocation"],
        "camera": ["camera", "photo", "image"],
        "microphone": ["microphone", "audio", "voice", "recording"],
        "storage": ["storage", "files", "documents"],
        "phone": ["phone number", "call", "device identifier"],
        "sms": ["sms", "text message"],
        "calendar": ["calendar", "event"],
    }

    permission_weights = {
        "contacts": 15,
        "location": 15,
        "camera": 12,
        "microphone": 12,
        "storage": 8,
        "phone": 10,
        "sms": 12,
        "calendar": 8,
    }

    checked_permissions = []

    for permission in permissions:
        name = permission.strip().lower()

        if not name:
            continue

        checked_permissions.append(name)
        keywords = permission_keywords.get(name, [name])

        disclosed = any(
            re.search(r"\b" + re.escape(word) + r"\b", policy)
            for word in keywords
        )

        if disclosed:
            findings.append({
                "category": "Permission disclosure",
                "item": permission,
                "status": "Mentioned in policy",
                "severity": "Information found",
                "explanation": (
                    f"The supplied policy mentions information related "
                    f"to {permission}. This does not confirm that the "
                    f"permission is used only for the stated purpose."
                )
            })
        else:
            points = permission_weights.get(name, 8)
            score += points

            findings.append({
                "category": "Permission disclosure",
                "item": permission,
                "status": "Not found",
                "severity": "Potential concern",
                "explanation": (
                    f"The supplied policy does not clearly mention "
                    f"information related to the {permission} permission."
                )
            })

    disclosure_checks = [
        {
            "name": "Data collection",
            "keywords": ["collect", "gather", "obtain", "personal data"],
            "points": 10,
            "explanation": "The policy does not clearly explain data collection."
        },
        {
            "name": "Data usage",
            "keywords": ["use", "process", "purpose"],
            "points": 8,
            "explanation": "The policy does not clearly explain how data is used."
        },
        {
            "name": "Third-party sharing",
            "keywords": ["share", "third party", "service provider", "disclose"],
            "points": 10,
            "explanation": "Third-party data sharing is not clearly disclosed."
        },
        {
            "name": "Data retention",
            "keywords": ["retain", "retention", "delete", "storage period"],
            "points": 8,
            "explanation": "The policy does not clearly explain data retention."
        }
    ]

    for check in disclosure_checks:
        found = any(
            keyword in policy
            for keyword in check["keywords"]
        )

        if found:
            findings.append({
                "category": check["name"],
                "item": check["name"],
                "status": "Mentioned in policy",
                "severity": "Information found",
                "explanation": (
                    f"The supplied policy contains information about "
                    f"{check['name'].lower()}. Review the full policy "
                    f"for the exact details."
                )
            })
        else:
            score += check["points"]

            findings.append({
                "category": check["name"],
                "item": check["name"],
                "status": "Not found",
                "severity": "Potential concern",
                "explanation": check["explanation"]
            })

    # Use Gemini's assessment as supporting context only.
    # It does not determine or invent the numerical score.
    if "mismatch" in assessment or "not clearly explained" in assessment:
        findings.append({
            "category": "AI assessment",
            "item": "Potential policy concerns",
            "status": "Review recommended",
            "severity": "Needs attention",
            "explanation": (
                "Gemini identified possible concerns in the supplied "
                "policy. Review the AI assessment and its evidence."
            )
        })

    score = min(max(score, 0), 100)

    if score <= 20:
        risk_level = "Low"
    elif score <= 45:
        risk_level = "Moderate"
    elif score <= 70:
        risk_level = "High"
    else:
        risk_level = "Very High"

    return {
        "app_name": app_name,
        "risk_score": score,
        "risk_level": risk_level,
        "findings": findings,
        "permissions_checked": checked_permissions,
        "method": "Rule-based indicative assessment",
        "disclaimer": (
            "This score evaluates disclosures in the supplied privacy "
            "policy and selected permissions. It does not verify actual "
            "application behaviour or establish a legal violation."
        )
    }
