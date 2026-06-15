from typing import List
from fastapi import APIRouter, Query
from app.models.contact import ContactDto, CreateContactDto
from app.services.contacts_service import ContactsService

router = APIRouter()


@router.get("", response_model=List[ContactDto])
def list_contacts(active_only: bool = Query(False)) -> List[ContactDto]:
    return ContactsService().get_all(active_only=active_only)


@router.get("/{contact_id}", response_model=ContactDto)
def get_contact(contact_id: str) -> ContactDto:
    return ContactsService().get_by_id(contact_id)


@router.post("", response_model=ContactDto, status_code=201)
def create_contact(body: CreateContactDto) -> ContactDto:
    return ContactsService().create(body)
