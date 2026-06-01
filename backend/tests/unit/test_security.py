from app.middleware.security_headers import SecurityHeadersMiddleware

def test_security_middleware_exists():
    assert SecurityHeadersMiddleware is not None
