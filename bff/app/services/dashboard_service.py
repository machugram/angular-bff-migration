from decimal import Decimal
from app.models.dashboard import DashboardSummaryDto, KpiCardDto, RecentTransactionDto
from app.repositories.accounts_repo import AccountsRepository
from app.repositories.transactions_repo import TransactionsRepository
from app.repositories.invoices_repo import InvoicesRepository


class DashboardService:
    """
    Aggregation service — combines data from three repositories into a single
    dashboard payload. In production these would be separate microservice calls
    executed concurrently via asyncio.gather().
    """

    def __init__(self) -> None:
        self._accounts = AccountsRepository()
        self._transactions = TransactionsRepository()
        self._invoices = InvoicesRepository()

    def get_summary(self) -> DashboardSummaryDto:
        accounts = self._accounts.find_all(active_only=True)

        total_assets = sum(
            a.balance for a in accounts
            if a.type == "ASSET" and a.normal_balance == "DEBIT"
        ) - sum(
            a.balance for a in accounts
            if a.type == "ASSET" and a.normal_balance == "CREDIT"
        )
        total_liabilities = sum(a.balance for a in accounts if a.type == "LIABILITY")
        total_equity = sum(a.balance for a in accounts if a.type == "EQUITY")
        total_revenue = sum(a.balance for a in accounts if a.type == "REVENUE")
        total_expenses = sum(a.balance for a in accounts if a.type == "EXPENSE")
        net_income = total_revenue - total_expenses

        recent_txns = self._transactions.find_recent(limit=8)
        recent_dtos = [
            RecentTransactionDto(
                id=t.id,
                date=t.date,
                description=t.description,
                reference=t.reference,
                total_debit=t.total_debit,
                status=t.status,
            )
            for t in recent_txns
        ]

        outstanding = self._invoices.find_outstanding()
        outstanding_total = sum(i.balance_due for i in outstanding)
        overdue_count = sum(1 for i in outstanding if i.status == "OVERDUE")

        kpis = [
            KpiCardDto(label="Total Assets", value=total_assets, change_pct=Decimal("4.2"), trend="up"),
            KpiCardDto(label="Total Liabilities", value=total_liabilities, change_pct=Decimal("-1.1"), trend="down"),
            KpiCardDto(label="Net Income (YTD)", value=net_income, change_pct=Decimal("12.5"), trend="up"),
            KpiCardDto(label="Outstanding AR", value=outstanding_total, change_pct=Decimal("0"), trend="flat"),
        ]

        return DashboardSummaryDto(
            total_assets=total_assets,
            total_liabilities=total_liabilities,
            total_equity=total_equity,
            net_income=net_income,
            outstanding_invoices_count=len(outstanding),
            outstanding_invoices_total=outstanding_total,
            overdue_invoices_count=overdue_count,
            recent_transactions=recent_dtos,
            kpi_cards=kpis,
        )
