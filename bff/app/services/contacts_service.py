from typing import List
from fastapi import HTTPException
from app.models.contact import ContactDto, CreateContactDto
from app.repositories.contacts_repo import ContactsRepository


class ContactsService:
    def __init__(self) -> None:
        self._repo = ContactsRepository()

    def get_all(self, active_only: bool = False) -> List[ContactDto]:
        return self._repo.find_all(active_only=active_only)

    def get_by_id(self, contact_id: str) -> ContactDto:
        contact = self._repo.find_by_id(contact_id)
        if not contact:
            raise HTTPException(status_code=404, detail=f"Contact {contact_id} not found")
        return contact

    def create(self, dto: CreateContactDto) -> ContactDto:
        return self._repo.create(dto)
