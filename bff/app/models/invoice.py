from __future__ import annotations
from decimal import Decimal
from typing import Literal, List
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


InvoiceStatus = Literal["DRAFT", "SENT", "PAID", "OVERDUE", "VOID"]


class InvoiceLineDto(_CamelModel):
    id: str
    description: str
    quantity: Decimal
    unit_price: Decimal
    tax_rate: Decimal
    line_total: Decimal
    line_tax: Decimal


class InvoiceDto(_CamelModel):
    id: str
    number: str
    contact_id: str
    contact_name: str
    date: str
    due_date: str
    status: InvoiceStatus
    lines: List[InvoiceLineDto]
    subtotal: Decimal
    tax_total: Decimal
    total: Decimal
    amount_paid: Decimal
    balance_due: Decimal
    notes: str
    created_at: str


class CreateInvoiceLineDto(_CamelModel):
    description: str
    quantity: Decimal
    unit_price: Decimal
    tax_rate: Decimal = Decimal("0.23")


class CreateInvoiceDto(_CamelModel):
    contact_id: str
    date: str
    due_date: str
    lines: List[CreateInvoiceLineDto]
    notes: str = ""
