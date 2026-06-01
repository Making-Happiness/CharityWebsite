from app.services.auth_service import authenticate

def test_authenticate_callable():
    assert callable(authenticate)
