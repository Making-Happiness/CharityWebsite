from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from app.services.donation_service import create_donation_intent, list_public_donations
from app.utils.response_formatter import ok, created

@api_view(["GET"])
@permission_classes([AllowAny])
def public_donations(request):
    return ok(list_public_donations())

@api_view(["POST"])
@permission_classes([AllowAny])
def donation_checkout(request):
    return created(create_donation_intent(request.data))
