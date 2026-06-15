from __future__ import annotations
from decimal import Decimal
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


AccountType = Literal["ASSET", "LIABILITY", "EQUITY", "REVENUE", "EXPENSE"]
NormalBalance = Literal["DEBIT", "CREDIT"]


class AccountDto(_CamelModel):
    id: str
    code: str
    name: str
    type: AccountType
    normal_balance: NormalBalance
    balance: Decimal
    parent_code: Optional[str] = None
    description: str
    is_active: bool


class CreateAccountDto(_CamelModel):
    code: str
    name: str
    type: AccountType
    normal_balance: NormalBalance
    parent_code: Optional[str] = None
    description: str = ""
