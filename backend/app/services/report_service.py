import csv
from io import StringIO
from app.models.donation import Allocation, Donation
from app.models.volunteer import VolunteerApplication

ALLOCATION_SPLIT = {"Medical Supplies": 45, "Daily Nutrition": 35, "Emergency Care": 20}

def allocate_donation(donation):
    if donation.allocations.exists():
        return
    for category, percent in ALLOCATION_SPLIT.items():
        Allocation.objects.create(donation=donation, category=category, amount_cents=donation.amount_cents * percent // 100)

def dashboard_summary():
    paid = Donation.objects.filter(status="paid")
    return {"total_raised_cents": sum(d.normalized_usd_cents for d in paid), "paid_donations": paid.count(), "volunteer_applications": VolunteerApplication.objects.count(), "allocation_split": ALLOCATION_SPLIT}

def donation_csv():
    output = StringIO()
    writer = csv.writer(output)
    writer.writerow(["id", "amount_cents", "currency", "status", "created_at"])
    for d in Donation.objects.order_by("-created_at"):
        writer.writerow([d.id, d.amount_cents, d.currency, d.status, d.created_at.isoformat()])
    return output.getvalue()
