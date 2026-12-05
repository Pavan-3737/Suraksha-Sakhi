
import json
from pathlib import Path


DATA_FILE = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "alternative_apps.json"
)


def load_alternative_apps():
    """Load the curated alternative application dataset."""

    if not DATA_FILE.exists():
        return []

    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def recommend_alternatives(app_name, category=None, limit=5):
    """
    Return alternative applications based on category
    and declared privacy transparency.

    Transparency scores are prototype comparison indicators,
    not verified safety or legal compliance scores.
    """

    apps = load_alternative_apps()

    candidates = [
        app for app in apps
        if app["name"].lower() != app_name.lower()
    ]

    if category:
        matching = [
            app for app in candidates
            if app["category"].lower() == category.lower()
        ]

        if matching:
            candidates = matching

    candidates.sort(
        key=lambda app: app.get("transparency_score", 0),
        reverse=True
    )

    recommendations = []

    for app in candidates[:limit]:
        recommendations.append({
            "name": app["name"],
            "category": app["category"],
            "platform": app["platform"],
            "transparency_score": app["transparency_score"],
            "privacy_highlights": app["privacy_highlights"],
            "source": app["source"],
            "note": (
                "Comparative transparency indicator only. "
                "This application is not guaranteed to be safe."
            )
        })

    return recommendations
