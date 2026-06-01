from django.db import models

class VolunteerApplication(models.Model):
    STATUS_CHOICES = [("Pending", "Pending"), ("Reviewed", "Reviewed"), ("Approved", "Approved"), ("Deferred", "Deferred")]
    first_name = models.CharField(max_length=80)
    email = models.EmailField(db_index=True)
    skills = models.TextField()
    availability = models.TextField()
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)

class VolunteerShift(models.Model):
    application = models.ForeignKey(VolunteerApplication, on_delete=models.CASCADE, related_name="shifts")
    starts_at = models.DateTimeField()
    ends_at = models.DateTimeField()
    location_label = models.CharField(max_length=120, default="Main care center")
