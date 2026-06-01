from django.db import models

class AuditLog(models.Model):
    actor = models.CharField(max_length=255)
    action = models.CharField(max_length=120)
    entity = models.CharField(max_length=120)
    created_at = models.DateTimeField(auto_now_add=True)
