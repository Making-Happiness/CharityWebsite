from app.middleware.csrf_middleware import StrictCsrfMiddleware

def test_csrf_middleware_alias_exists():
    assert StrictCsrfMiddleware is not None
