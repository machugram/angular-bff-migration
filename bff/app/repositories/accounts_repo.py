import json
import uuid
from pathlib import Path
from typing import List, Optional
from app.models.account import AccountDto, CreateAccountDto

_DATA = Path(__file__).parent.parent / "data" / "accounts.json"


class AccountsRepository:
    def __init__(self) -> None:
        with open(_DATA) as f:
            self._records: List[dict] = json.load(f)

    def find_all(self, active_only: bool = False) -> List[AccountDto]:
        records = self._records
        if active_only:
            records = [r for r in records if r["is_active"]]
        return [AccountDto.model_validate(r) for r in records]

    def find_by_id(self, account_id: str) -> Optional[AccountDto]:
        record = next((r for r in self._records if r["id"] == account_id), None)
        return AccountDto.model_validate(record) if record else None

    def find_by_code(self, code: str) -> Optional[AccountDto]:
        record = next((r for r in self._records if r["code"] == code), None)
        return AccountDto.model_validate(record) if record else None

    def create(self, dto: CreateAccountDto) -> AccountDto:
        record = {
            "id": str(uuid.uuid4()),
            "code": dto.code,
            "name": dto.name,
            "type": dto.type,
            "normal_balance": dto.normal_balance,
            "balance": float(0),
            "parent_code": dto.parent_code,
            "description": dto.description,
            "is_active": True,
        }
        self._records.append(record)
        return AccountDto.model_validate(record)
