from rest_framework.decorators import api_view
from app.services.volunteer_service import create_application, list_applications
from app.utils.response_formatter import ok, created

@api_view(["POST"])
def volunteer_apply(request):
    return created(create_application(request.data))

@api_view(["GET"])
def volunteer_applications(request):
    return ok(list_applications())
