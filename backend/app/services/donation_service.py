from app.models.donor import Donor
from app.models.donation import Donation
from app.services.payment_service import create_payment_instruction, create_stripe_checkout
from app.utils.currency_utils import normalize_to_usd_cents
from app.utils.validators import require_fields

def create_donation_intent(payload):
    require_fields(payload, ["amount", "currency", "email", "provider"])
    amount_cents = int(float(payload["amount"]) * 100)
    currency = payload["currency"].upper()
    donor = Donor.objects.create(email=payload["email"], display_name=payload.get("display_name", ""), is_anonymous_public=bool(payload.get("anonymous")))
    donation = Donation.objects.create(
        donor=donor,
        amount_cents=amount_cents,
        currency=currency,
        normalized_usd_cents=normalize_to_usd_cents(amount_cents, currency),
        provider=payload["provider"],
        is_recurring=bool(payload.get("recurring")),
        is_anonymous_public=bool(payload.get("anonymous")),
    )
    checkout = create_stripe_checkout(donation) if payload["provider"] == "stripe" else create_payment_instruction(donation)
    return {"donation_id": donation.id, "checkout": checkout}

def list_public_donations():
    rows = Donation.objects.filter(status="paid").select_related("donor").order_by("-created_at")[:20]
    return [{"amount_cents": d.amount_cents, "currency": d.currency, "name": "Anonymous" if d.is_anonymous_public else d.donor.public_name()} for d in rows]
