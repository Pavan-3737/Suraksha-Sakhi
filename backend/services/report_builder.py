
from datetime import datetime


def build_privacy_report(
    app_name,
    risk_result,
    gemini_assessment
):
    """
    Combines the rule-based risk assessment and Gemini
    assessment into a structured privacy report.
    """

    findings = risk_result.get("findings", [])

    report = {
        "report_title": "Suraksha Sakhi Privacy Report",
        "app_name": app_name,
        "generated_at": datetime.now().strftime(
            "%d-%m-%Y %H:%M:%S"
        ),
        "risk_score": risk_result.get("risk_score", 0),
        "risk_level": risk_result.get("risk_level", "Unknown"),
        "risk_method": risk_result.get("method", ""),
        "findings": findings,
        "gemini_assessment": gemini_assessment,
        "summary": {
            "total_findings": len(findings),
            "potential_concerns": sum(
                1 for item in findings
                if item.get("severity") == "Potential concern"
            ),
            "information_found": sum(
                1 for item in findings
                if item.get("severity") == "Information found"
            )
        },
        "recommendations": [
            "Review the application's requested permissions.",
            "Check whether each permission has a clear purpose.",
            "Read the privacy policy before giving consent.",
            "Review the application's third-party sharing practices.",
            "Check how long personal information is retained.",
            "Withdraw consent or request erasure where applicable."
        ],
        "disclaimer": risk_result.get(
            "disclaimer",
            "This is an indicative policy-based assessment."
        )
    }

    return report


def report_to_text(report):
    """
    Converts the structured report into readable text.
    Useful for displaying, copying and downloading reports.
    """

    lines = [
        "# " + report.get("report_title", "Privacy Report"),
        "",
        "Application: " + report.get("app_name", "Unknown"),
        "Generated: " + report.get("generated_at", ""),
        "",
        "## Privacy Risk Assessment",
        "",
        "Risk Score: " + str(report.get("risk_score", 0)) + "/100",
        "Risk Level: " + report.get("risk_level", "Unknown"),
        "",
        "## Findings",
        ""
    ]

    for index, finding in enumerate(
        report.get("findings", []),
        start=1
    ):
        lines.extend([
            f"{index}. {finding.get('item', 'Finding')}",
            "Category: " + finding.get("category", ""),
            "Status: " + finding.get("status", ""),
            "Severity: " + finding.get("severity", ""),
            "Explanation: " + finding.get("explanation", ""),
            ""
        ])

    summary = report.get("summary", {})

    lines.extend([
        "## Summary",
        "",
        "Total findings: " + str(
            summary.get("total_findings", 0)
        ),
        "Potential concerns: " + str(
            summary.get("potential_concerns", 0)
        ),
        "Information found: " + str(
            summary.get("information_found", 0)
        ),
        "",
        "## Gemini Privacy Policy Assessment",
        "",
        report.get("gemini_assessment", ""),
        "",
        "## Recommendations",
        ""
    ])

    for recommendation in report.get("recommendations", []):
        lines.append("- " + recommendation)

    lines.extend([
        "",
        "## Disclaimer",
        "",
        report.get("disclaimer", "")
    ])

    return "\n".join(lines)
