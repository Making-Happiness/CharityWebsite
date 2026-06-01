SECURE_COOKIE_SETTINGS = {"httponly": True, "secure": True, "samesite": "Strict"}
SENSITIVE_PATHS = ("/api/v1/auth", "/api/v1/donations/checkout", "/api/v1/admin")
