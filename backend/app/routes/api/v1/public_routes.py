from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from app.services.analytics_service import public_metrics
from app.utils.response_formatter import ok

@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    return ok({"status": "healthy", "service": "mother-theresa-home-charity-api"})

@api_view(["GET"])
@permission_classes([AllowAny])
def metrics(request):
    return ok(public_metrics())
