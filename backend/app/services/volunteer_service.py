from app.models.volunteer import VolunteerApplication
from app.utils.validators import require_fields, validate_email

def create_application(payload):
    require_fields(payload, ["first_name", "email", "skills", "availability"])
    validate_email(payload["email"])
    application = VolunteerApplication.objects.create(first_name=payload["first_name"], email=payload["email"], skills=payload["skills"], availability=payload["availability"])
    return {"id": application.id, "status": application.status}

def list_applications():
    return [{"id": a.id, "first_name": a.first_name, "status": a.status, "created_at": a.created_at.isoformat()} for a in VolunteerApplication.objects.order_by("-created_at")]
