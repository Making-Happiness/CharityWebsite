from django.db import models

class Donor(models.Model):
    email = models.EmailField(db_index=True)
    display_name = models.CharField(max_length=120, blank=True)
    is_anonymous_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def public_name(self):
        return "Anonymous" if self.is_anonymous_public else (self.display_name or "Supporter")
