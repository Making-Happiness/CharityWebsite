from django.contrib.auth import authenticate as django_authenticate
from django.contrib.auth import get_user_model
from django.conf import settings
from rest_framework_simplejwt.tokens import RefreshToken
from secrets import compare_digest

def authenticate(payload):
    user = django_authenticate(username=payload.get("email", "").strip(), password=payload.get("password", ""))
    if not user:
        raise ValueError("Invalid credentials")
    refresh = RefreshToken.for_user(user)
    return {"access_token": str(refresh.access_token), "refresh_token": str(refresh), "user": {"email": user.email, "role": "admin" if user.is_staff else "user"}}

def create_admin_account(payload):
    invite_code = settings.ADMIN_INVITE_CODE or ""
    supplied_code = payload.get("secret_key", "")
    if not invite_code or not compare_digest(supplied_code, invite_code):
        raise ValueError("Invalid admin registration secret.")
    email = payload.get("email", "").strip().lower()
    password = payload.get("password", "")
    if not email or not password:
        raise ValueError("Email and password are required.")
    if len(password) < 10:
        raise ValueError("Password must be at least 10 characters.")
    User = get_user_model()
    if User.objects.filter(username=email).exists():
        raise ValueError("An account with this email already exists.")
    user = User.objects.create_user(username=email, email=email, password=password, is_staff=True, is_superuser=True)
    refresh = RefreshToken.for_user(user)
    return {"access_token": str(refresh.access_token), "refresh_token": str(refresh), "user": {"email": user.email, "role": "admin"}}

def create_volunteer_account(payload):
    email = payload.get("email", "").strip().lower()
    password = payload.get("password", "")
    if not email or not password:
        raise ValueError("Email and password are required.")
    if len(password) < 10:
        raise ValueError("Password must be at least 10 characters.")
    User = get_user_model()
    if User.objects.filter(username=email).exists():
        raise ValueError("An account with this email already exists.")
    user = User.objects.create_user(username=email, email=email, password=password, is_staff=False, is_superuser=False)
    refresh = RefreshToken.for_user(user)
    return {"access_token": str(refresh.access_token), "refresh_token": str(refresh), "user": {"email": user.email, "role": "volunteer"}}
