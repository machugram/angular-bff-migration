from __future__ import annotations
from decimal import Decimal
from typing import Literal, List
from pydantic import BaseModel, ConfigDict, computed_field
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


TransactionStatus = Literal["DRAFT", "POSTED", "VOID"]


class TransactionLineDto(_CamelModel):
    id: str
    account_code: str
    account_name: str
    description: str
    debit: Decimal
    credit: Decimal


class TransactionDto(_CamelModel):
    id: str
    date: str
    description: str
    reference: str
    status: TransactionStatus
    created_at: str
    lines: List[TransactionLineDto]

    @computed_field
    @property
    def total_debit(self) -> Decimal:
        return sum(l.debit for l in self.lines)

    @computed_field
    @property
    def total_credit(self) -> Decimal:
        return sum(l.credit for l in self.lines)

    @computed_field
    @property
    def is_balanced(self) -> bool:
        return self.total_debit == self.total_credit


class CreateTransactionLineDto(_CamelModel):
    account_code: str
    description: str
    debit: Decimal
    credit: Decimal


class CreateTransactionDto(_CamelModel):
    date: str
    description: str
    reference: str
    lines: List[CreateTransactionLineDto]
