from typing import List
from fastapi import HTTPException
from app.models.invoice import InvoiceDto, CreateInvoiceDto
from app.repositories.invoices_repo import InvoicesRepository
from app.repositories.contacts_repo import ContactsRepository


class InvoicesService:
    def __init__(self) -> None:
        self._repo = InvoicesRepository()
        self._contacts_repo = ContactsRepository()

    def get_all(self) -> List[InvoiceDto]:
        return self._repo.find_all()

    def get_by_id(self, invoice_id: str) -> InvoiceDto:
        invoice = self._repo.find_by_id(invoice_id)
        if not invoice:
            raise HTTPException(status_code=404, detail=f"Invoice {invoice_id} not found")
        return invoice

    def get_outstanding(self) -> List[InvoiceDto]:
        return self._repo.find_outstanding()

    def create(self, dto: CreateInvoiceDto) -> InvoiceDto:
        contact = self._contacts_repo.find_by_id(dto.contact_id)
        if not contact:
            raise HTTPException(status_code=422, detail=f"Contact {dto.contact_id} not found")
        if not dto.lines:
            raise HTTPException(status_code=422, detail="Invoice must have at least one line")
        return self._repo.create(dto, contact_name=contact.name)
