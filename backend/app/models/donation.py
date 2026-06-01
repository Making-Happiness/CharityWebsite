from django.db import models
from app.models.campaign import Campaign
from app.models.donor import Donor

class Donation(models.Model):
    donor = models.ForeignKey(Donor, null=True, blank=True, on_delete=models.SET_NULL, related_name="donations")
    campaign = models.ForeignKey(Campaign, null=True, blank=True, on_delete=models.SET_NULL, related_name="donations")
    amount_cents = models.PositiveIntegerField()
    currency = models.CharField(max_length=3)
    normalized_usd_cents = models.PositiveIntegerField()
    provider = models.CharField(max_length=32)
    provider_session_id = models.CharField(max_length=255, blank=True, db_index=True)
    status = models.CharField(max_length=32, default="pending")
    is_recurring = models.BooleanField(default=False)
    is_anonymous_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

class Allocation(models.Model):
    donation = models.ForeignKey(Donation, on_delete=models.CASCADE, related_name="allocations")
    category = models.CharField(max_length=80)
    amount_cents = models.PositiveIntegerField()

class Receipt(models.Model):
    donation = models.OneToOneField(Donation, on_delete=models.CASCADE, related_name="receipt")
    receipt_number = models.CharField(max_length=64, unique=True)
    file_path = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
