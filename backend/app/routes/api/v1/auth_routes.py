from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from app.services.auth_service import authenticate, create_admin_account, create_volunteer_account
from app.utils.response_formatter import ok, error

@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
    try:
        tokens = authenticate(request.data)
    except ValueError as exc:
        return error(str(exc), 400)
    response = ok({"access_token": tokens["access_token"], "user": tokens["user"]})
    response.set_cookie("refresh_token", tokens["refresh_token"], httponly=True, secure=not settings.DEBUG, samesite="Strict", path="/api/v1/auth")
    return response

@api_view(["POST"])
@permission_classes([AllowAny])
def register_admin(request):
    try:
        tokens = create_admin_account(request.data)
    except ValueError as exc:
        return error(str(exc), 400)
    response = ok({"access_token": tokens["access_token"], "user": tokens["user"]})
    response.set_cookie("refresh_token", tokens["refresh_token"], httponly=True, secure=not settings.DEBUG, samesite="Strict", path="/api/v1/auth")
    return response

@api_view(["POST"])
@permission_classes([AllowAny])
def register_volunteer(request):
    try:
        tokens = create_volunteer_account(request.data)
    except ValueError as exc:
        return error(str(exc), 400)
    response = ok({"access_token": tokens["access_token"], "user": tokens["user"]})
    response.set_cookie("refresh_token", tokens["refresh_token"], httponly=True, secure=not settings.DEBUG, samesite="Strict", path="/api/v1/auth")
    return response
