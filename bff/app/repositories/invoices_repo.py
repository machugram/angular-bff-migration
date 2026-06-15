import json
import uuid
from datetime import datetime
from decimal import Decimal
from pathlib import Path
from typing import List, Optional
from app.models.invoice import InvoiceDto, CreateInvoiceDto, InvoiceLineDto

_DATA = Path(__file__).parent.parent / "data" / "invoices.json"


class InvoicesRepository:
    def __init__(self) -> None:
        with open(_DATA) as f:
            self._records: List[dict] = json.load(f)

    def find_all(self) -> List[InvoiceDto]:
        return [InvoiceDto.model_validate(r) for r in self._records]

    def find_by_id(self, invoice_id: str) -> Optional[InvoiceDto]:
        record = next((r for r in self._records if r["id"] == invoice_id), None)
        return InvoiceDto.model_validate(record) if record else None

    def find_outstanding(self) -> List[InvoiceDto]:
        return [
            InvoiceDto.model_validate(r)
            for r in self._records
            if r["status"] in ("SENT", "OVERDUE")
        ]

    def create(self, dto: CreateInvoiceDto, contact_name: str) -> InvoiceDto:
        inv_num = f"INV-{str(len(self._records) + 1).zfill(3)}"
        lines = []
        subtotal = Decimal("0")
        tax_total = Decimal("0")

        for i, line in enumerate(dto.lines, 1):
            line_total = line.quantity * line.unit_price
            line_tax = line_total * line.tax_rate
            subtotal += line_total
            tax_total += line_tax
            lines.append({
                "id": f"IL{uuid.uuid4().hex[:6].upper()}",
                "description": line.description,
                "quantity": float(line.quantity),
                "unit_price": float(line.unit_price),
                "tax_rate": float(line.tax_rate),
                "line_total": float(line_total),
                "line_tax": float(line_tax),
            })

        record = {
            "id": inv_num,
            "number": inv_num,
            "contact_id": dto.contact_id,
            "contact_name": contact_name,
            "date": dto.date,
            "due_date": dto.due_date,
            "status": "DRAFT",
            "lines": lines,
            "subtotal": float(subtotal),
            "tax_total": float(tax_total),
            "total": float(subtotal + tax_total),
            "amount_paid": 0.0,
            "balance_due": float(subtotal + tax_total),
            "notes": dto.notes,
            "created_at": datetime.now().isoformat(),
        }
        self._records.append(record)
        return InvoiceDto.model_validate(record)
