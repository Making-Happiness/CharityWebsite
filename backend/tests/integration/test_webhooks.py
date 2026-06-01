from app.routes.api.v1.webhook_routes import stripe_webhook

def test_webhook_view_exists():
    assert callable(stripe_webhook)
