import json
import uuid
from datetime import datetime
from pathlib import Path
from typing import List, Optional
from app.models.contact import ContactDto, CreateContactDto

_DATA = Path(__file__).parent.parent / "data" / "contacts.json"


class ContactsRepository:
    def __init__(self) -> None:
        with open(_DATA) as f:
            self._records: List[dict] = json.load(f)

    def find_all(self, active_only: bool = False) -> List[ContactDto]:
        records = self._records
        if active_only:
            records = [r for r in records if r["is_active"]]
        return [ContactDto.model_validate(r) for r in records]

    def find_by_id(self, contact_id: str) -> Optional[ContactDto]:
        record = next((r for r in self._records if r["id"] == contact_id), None)
        return ContactDto.model_validate(record) if record else None

    def create(self, dto: CreateContactDto) -> ContactDto:
        record = {
            "id": f"C{str(len(self._records) + 1).zfill(3)}",
            "name": dto.name,
            "type": dto.type,
            "email": dto.email,
            "phone": dto.phone,
            "address": dto.address,
            "tax_id": dto.tax_id,
            "is_active": True,
            "created_at": datetime.now().isoformat(),
        }
        self._records.append(record)
        return ContactDto.model_validate(record)
