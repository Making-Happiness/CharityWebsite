from app.models.campaign import Campaign
from app.models.impact_story import ImpactStory
from database.connection import db

def seed():
    if not Campaign.query.first():
        db.session.add(Campaign(slug="care-fund", title="Compassionate Care Fund", summary="Medical, nutrition, and emergency care support.", goal_amount_cents=5000000))
    if not ImpactStory.query.first():
        db.session.add(ImpactStory(title="A safer recovery", anonymized_summary="An anonymized resident received steady care and nutrition support.", program_area="Emergency Care"))
    db.session.commit()
