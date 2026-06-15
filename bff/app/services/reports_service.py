from decimal import Decimal
from datetime import date
from app.models.reports import (
    TrialBalanceDto, TrialBalanceLineDto,
    PnlDto, PnlLineDto,
    BalanceSheetDto, BalanceSheetSectionDto,
)
from app.repositories.accounts_repo import AccountsRepository


class ReportsService:
    def __init__(self) -> None:
        self._accounts_repo = AccountsRepository()

    def get_trial_balance(self, as_of: str | None = None) -> TrialBalanceDto:
        accounts = self._accounts_repo.find_all(active_only=True)
        lines = []
        total_debits = Decimal("0")
        total_credits = Decimal("0")

        for account in sorted(accounts, key=lambda a: a.code):
            if account.normal_balance == "DEBIT":
                debit_bal = account.balance
                credit_bal = Decimal("0")
                total_debits += debit_bal
            else:
                debit_bal = Decimal("0")
                credit_bal = account.balance
                total_credits += credit_bal

            lines.append(TrialBalanceLineDto(
                account_code=account.code,
                account_name=account.name,
                account_type=account.type,
                debit_balance=debit_bal,
                credit_balance=credit_bal,
            ))

        return TrialBalanceDto(
            as_of_date=as_of or date.today().isoformat(),
            lines=lines,
            total_debits=total_debits,
            total_credits=total_credits,
            is_balanced=total_debits == total_credits,
        )

    def get_profit_and_loss(self, period_start: str, period_end: str) -> PnlDto:
        accounts = self._accounts_repo.find_all(active_only=True)

        revenue_lines = [
            PnlLineDto(account_code=a.code, account_name=a.name, amount=a.balance)
            for a in accounts if a.type == "REVENUE"
        ]
        expense_lines = [
            PnlLineDto(account_code=a.code, account_name=a.name, amount=a.balance)
            for a in accounts if a.type == "EXPENSE"
        ]

        total_revenue = sum(l.amount for l in revenue_lines)
        total_expenses = sum(l.amount for l in expense_lines)

        return PnlDto(
            period_start=period_start,
            period_end=period_end,
            revenue_lines=revenue_lines,
            expense_lines=expense_lines,
            total_revenue=total_revenue,
            total_expenses=total_expenses,
            net_income=total_revenue - total_expenses,
        )

    def get_balance_sheet(self, as_of: str | None = None) -> BalanceSheetDto:
        accounts = self._accounts_repo.find_all(active_only=True)

        def section(acct_type: str, label: str) -> BalanceSheetSectionDto:
            lines = [
                PnlLineDto(account_code=a.code, account_name=a.name, amount=a.balance)
                for a in accounts if a.type == acct_type
            ]
            total = sum(l.amount for l in lines)
            return BalanceSheetSectionDto(label=label, lines=lines, total=total)

        assets = section("ASSET", "Assets")
        liabilities = section("LIABILITY", "Liabilities")
        equity = section("EQUITY", "Equity")

        pnl = self.get_profit_and_loss("2024-01-01", as_of or date.today().isoformat())
        equity.lines.append(PnlLineDto(
            account_code="NET",
            account_name="Net Income (Current Period)",
            amount=pnl.net_income,
        ))
        equity.total += pnl.net_income

        total_l_e = liabilities.total + equity.total

        return BalanceSheetDto(
            as_of_date=as_of or date.today().isoformat(),
            assets=assets,
            liabilities=liabilities,
            equity=equity,
            total_liabilities_and_equity=total_l_e,
            is_balanced=assets.total == total_l_e,
        )
