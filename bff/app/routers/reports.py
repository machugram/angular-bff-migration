from fastapi import APIRouter, Query
from app.models.reports import TrialBalanceDto, PnlDto, BalanceSheetDto
from app.services.reports_service import ReportsService

router = APIRouter()


@router.get("/trial-balance", response_model=TrialBalanceDto)
def get_trial_balance(as_of: str | None = Query(None)) -> TrialBalanceDto:
    return ReportsService().get_trial_balance(as_of)


@router.get("/profit-loss", response_model=PnlDto)
def get_profit_and_loss(
    period_start: str = Query("2024-01-01"),
    period_end: str = Query("2024-12-31"),
) -> PnlDto:
    return ReportsService().get_profit_and_loss(period_start, period_end)


@router.get("/balance-sheet", response_model=BalanceSheetDto)
def get_balance_sheet(as_of: str | None = Query(None)) -> BalanceSheetDto:
    return ReportsService().get_balance_sheet(as_of)
