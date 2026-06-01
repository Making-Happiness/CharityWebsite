import os
from datetime import datetime, timedelta, timezone
import jwt

def create_token(user_id, role, ttl_seconds):
    now = datetime.now(timezone.utc)
    return jwt.encode({"sub": str(user_id), "role": role, "iat": now, "exp": now + timedelta(seconds=ttl_seconds)}, os.getenv("JWT_SECRET", "dev-only-change-me"), algorithm="HS256")

def decode_token(token):
    try:
        return jwt.decode(token, os.getenv("JWT_SECRET", "dev-only-change-me"), algorithms=["HS256"])
    except jwt.PyJWTError:
        return None
