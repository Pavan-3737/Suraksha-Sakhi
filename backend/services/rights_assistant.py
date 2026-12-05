
def get_permission_guidance(permission):
    guidance = {
        "Camera": "Open your phone Settings, find the app under Apps, select Permissions, and disable Camera access.",
        "Microphone": "Open your phone Settings, find the app under Apps, select Permissions, and disable Microphone access.",
        "Location": "Open your phone Settings, find the app under Apps, select Permissions, and change Location access.",
        "Contacts": "Open your phone Settings, find the app under Apps, select Permissions, and disable Contacts access.",
        "Storage": "Open your phone Settings, find the app under Apps, select Permissions, and review or disable file access."
    }

    return guidance.get(
        permission,
        "Open your phone Settings, find the app under Apps, select Permissions, and review the permission."
    )


def create_consent_withdrawal_draft(app_name, user_name):
    return f"""
Subject: Request to Withdraw Consent

Dear {app_name} Support Team,

I, {user_name}, would like to withdraw the consent
previously provided for the processing of my personal data.

Please review my request and confirm the steps taken.

Thank you.
"""


def create_data_erasure_draft(app_name, user_name, email):
    return f"""
Subject: Request for Erasure of Personal Data

Dear {app_name} Support Team,

I, {user_name}, request the erasure of my personal
data associated with my account.

Registered email: {email}

Please review this request and inform me about the
steps required to complete the erasure.

Kindly confirm once the request has been processed.

Thank you.
"""


def get_rights_options():
    return [
        "Permission revocation guidance",
        "Consent withdrawal request",
        "Personal data erasure request"
    ]
