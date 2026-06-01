from django.http import HttpResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from app.services.report_service import dashboard_summary, donation_csv
from app.utils.response_formatter import ok

@api_view(["GET"])
@permission_classes([IsAdminUser])
def admin_dashboard(request):
    return ok(dashboard_summary())

@api_view(["GET"])
@permission_classes([IsAdminUser])
def donation_export_csv(request):
    csv_text = donation_csv()
    response = HttpResponse(csv_text, content_type="text/csv")
    response["Content-Disposition"] = "attachment; filename=donations.csv"
    return response
