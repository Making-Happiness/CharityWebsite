import stripe
from django.conf import settings
from app.models.donation import Donation
from app.services.report_service import allocate_donation

stripe.api_key = settings.STRIPE_SECRET_KEY

PAYMENT_LABELS = {
    "gcash": "GCash",
    "maya": "Maya / PayMaya",
    "bpi": "BPI bank transfer",
    "bdo": "BDO bank transfer",
    "unionbank": "UnionBank transfer",
    "qr": "QR code payment",
    "bank": "Other bank transfer",
    "paypal": "PayPal",
}

def create_stripe_checkout(donation):
    if not stripe.api_key:
        return {"provider": "stripe", "mode": "test_stub", "donation_id": donation.id}
    session = stripe.checkout.Session.create(
        mode="subscription" if donation.is_recurring else "payment",
        payment_method_types=["card"],
        success_url=f"{settings.FRONTEND_URL}/donate?success=true",
        cancel_url=f"{settings.FRONTEND_URL}/donate?cancelled=true",
        line_items=[{"price_data": {"currency": donation.currency.lower(), "unit_amount": donation.amount_cents, "product_data": {"name": "Charitable donation"}}, "quantity": 1}],
        metadata={"donation_id": donation.id},
    )
    donation.provider_session_id = session.id
    donation.save(update_fields=["provider_session_id"])
    return {"provider": "stripe", "checkout_url": session.url}

def create_payment_instruction(donation):
    label = PAYMENT_LABELS.get(donation.provider, "Manual payment")
    return {
        "provider": donation.provider,
        "label": label,
        "mode": "manual_instruction",
        "donation_id": donation.id,
        "message": "Payment instructions and QR codes will be shown here once the charity provides verified account details.",
        "receipt_note": "After confirmation, the admin can issue a PDF receipt and email confirmation."
    }

def handle_stripe_webhook(payload, signature):
    event = stripe.Webhook.construct_event(payload, signature, settings.STRIPE_WEBHOOK_SECRET) if settings.STRIPE_WEBHOOK_SECRET else {"type": "checkout.session.completed", "data": {"object": {}}}
    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        donation_id = (session.get("metadata") or {}).get("donation_id")
        if donation_id:
            donation = Donation.objects.filter(id=donation_id).first()
            if donation:
                donation.status = "paid"
                donation.save(update_fields=["status"])
                allocate_donation(donation)
