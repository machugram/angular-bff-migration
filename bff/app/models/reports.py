from __future__ import annotations
from decimal import Decimal
from typing import List
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class TrialBalanceLineDto(_CamelModel):
    account_code: str
    account_name: str
    account_type: str
    debit_balance: Decimal
    credit_balance: Decimal


class TrialBalanceDto(_CamelModel):
    as_of_date: str
    lines: List[TrialBalanceLineDto]
    total_debits: Decimal
    total_credits: Decimal
    is_balanced: bool


class PnlLineDto(_CamelModel):
    account_code: str
    account_name: str
    amount: Decimal


class PnlDto(_CamelModel):
    period_start: str
    period_end: str
    revenue_lines: List[PnlLineDto]
    expense_lines: List[PnlLineDto]
    total_revenue: Decimal
    total_expenses: Decimal
    net_income: Decimal


class BalanceSheetSectionDto(_CamelModel):
    label: str
    lines: List[PnlLineDto]
    total: Decimal


class BalanceSheetDto(_CamelModel):
    as_of_date: str
    assets: BalanceSheetSectionDto
    liabilities: BalanceSheetSectionDto
    equity: BalanceSheetSectionDto
    total_liabilities_and_equity: Decimal
    is_balanced: bool
