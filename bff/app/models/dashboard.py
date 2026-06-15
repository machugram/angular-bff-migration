from __future__ import annotations
from decimal import Decimal
from typing import List
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class KpiCardDto(_CamelModel):
    label: str
    value: Decimal
    change_pct: Decimal
    trend: str  # "up" | "down" | "flat"


class RecentTransactionDto(_CamelModel):
    id: str
    date: str
    description: str
    reference: str
    total_debit: Decimal
    status: str


class DashboardSummaryDto(_CamelModel):
    """
    BFF aggregation endpoint — combines data from accounts, transactions,
    and invoices into a single response for the dashboard page.
    Prevents multiple round-trips from the SPA.
    """
    total_assets: Decimal
    total_liabilities: Decimal
    total_equity: Decimal
    net_income: Decimal
    outstanding_invoices_count: int
    outstanding_invoices_total: Decimal
    overdue_invoices_count: int
    recent_transactions: List[RecentTransactionDto]
    kpi_cards: List[KpiCardDto]
