from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from app.services.payment_service import handle_stripe_webhook
from app.utils.response_formatter import ok

@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def stripe_webhook(request):
    handle_stripe_webhook(request.body, request.headers.get("Stripe-Signature", ""))
    return ok({"received": True})
