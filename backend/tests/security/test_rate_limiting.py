from app.middleware.rate_limit_middleware import sensitive_rate_limit

def test_rate_limit_decorator_exists():
    assert callable(sensitive_rate_limit)
