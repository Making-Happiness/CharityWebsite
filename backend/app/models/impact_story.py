from django.db import models

class ImpactStory(models.Model):
    title = models.CharField(max_length=160)
    anonymized_summary = models.TextField()
    program_area = models.CharField(max_length=80)
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
