from django.urls import reverse, resolve

def test_health_route_resolves():
    assert resolve("/api/v1/public/health").func.__name__ == "health"
