from django.contrib import admin
from django.urls import path
from app.routes.api.v1.public_routes import health, metrics
from app.routes.api.v1.donation_routes import donation_checkout, public_donations
from app.routes.api.v1.volunteer_routes import volunteer_apply, volunteer_applications
from app.routes.api.v1.admin_routes import admin_dashboard, donation_export_csv
from app.routes.api.v1.auth_routes import login, register_admin, register_volunteer
from app.routes.api.v1.webhook_routes import stripe_webhook

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/public/health", health),
    path("api/v1/public/metrics", metrics),
    path("api/v1/donations/", public_donations),
    path("api/v1/donations/checkout", donation_checkout),
    path("api/v1/volunteers/applications", volunteer_apply),
    path("api/v1/volunteers/applications/list", volunteer_applications),
    path("api/v1/admin/dashboard", admin_dashboard),
    path("api/v1/admin/exports/donations.csv", donation_export_csv),
    path("api/v1/auth/login", login),
    path("api/v1/auth/register-admin", register_admin),
    path("api/v1/auth/register-volunteer", register_volunteer),
    path("api/v1/webhooks/stripe", stripe_webhook),
]
