from __future__ import annotations
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class _CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


ContactType = Literal["CUSTOMER", "VENDOR", "BOTH"]


class ContactDto(_CamelModel):
    id: str
    name: str
    type: ContactType
    email: str
    phone: str
    address: str
    tax_id: Optional[str] = None
    is_active: bool
    created_at: str


class CreateContactDto(_CamelModel):
    name: str
    type: ContactType
    email: str
    phone: str = ""
    address: str = ""
    tax_id: Optional[str] = None
