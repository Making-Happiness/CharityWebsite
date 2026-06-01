from app.models.donation import Donation
from app.models.impact_story import ImpactStory

def public_metrics():
    paid = Donation.objects.filter(status="paid")
    return {"raised_cents": sum(d.normalized_usd_cents for d in paid), "supporters": paid.count(), "stories": ImpactStory.objects.filter(published=True).count()}
