from fastapi import APIRouter
from app.models.dashboard import DashboardSummaryDto
from app.services.dashboard_service import DashboardService

router = APIRouter()


@router.get("/summary", response_model=DashboardSummaryDto)
def get_dashboard_summary() -> DashboardSummaryDto:
    return DashboardService().get_summary()
