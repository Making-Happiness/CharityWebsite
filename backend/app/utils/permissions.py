def is_admin_claim(claims):
    return claims.get("role") == "admin"
