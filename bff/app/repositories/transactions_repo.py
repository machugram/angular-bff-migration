import json
import uuid
from datetime import datetime
from pathlib import Path
from typing import List, Optional
from app.models.transaction import TransactionDto, CreateTransactionDto, TransactionLineDto

_DATA = Path(__file__).parent.parent / "data" / "transactions.json"


class TransactionsRepository:
    def __init__(self) -> None:
        with open(_DATA) as f:
            self._records: List[dict] = json.load(f)

    def find_all(self) -> List[TransactionDto]:
        return [TransactionDto.model_validate(r) for r in self._records]

    def find_recent(self, limit: int = 10) -> List[TransactionDto]:
        sorted_records = sorted(self._records, key=lambda r: r["date"], reverse=True)
        return [TransactionDto.model_validate(r) for r in sorted_records[:limit]]

    def find_by_id(self, txn_id: str) -> Optional[TransactionDto]:
        record = next((r for r in self._records if r["id"] == txn_id), None)
        return TransactionDto.model_validate(record) if record else None

    def create(self, dto: CreateTransactionDto) -> TransactionDto:
        txn_id = f"TXN-{uuid.uuid4().hex[:6].upper()}"
        record = {
            "id": txn_id,
            "date": dto.date,
            "description": dto.description,
            "reference": dto.reference,
            "status": "DRAFT",
            "created_at": datetime.now().isoformat(),
            "lines": [
                {
                    "id": f"L{uuid.uuid4().hex[:6].upper()}",
                    "account_code": line.account_code,
                    "account_name": line.account_code,
                    "description": line.description,
                    "debit": float(line.debit),
                    "credit": float(line.credit),
                }
                for line in dto.lines
            ],
        }
        self._records.append(record)
        return TransactionDto.model_validate(record)
