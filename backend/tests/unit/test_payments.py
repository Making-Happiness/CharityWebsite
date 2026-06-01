from app.services.payment_service import create_stripe_checkout

def test_payment_service_callable():
    assert callable(create_stripe_checkout)
