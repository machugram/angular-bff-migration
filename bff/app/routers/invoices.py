from typing import List
from fastapi import APIRouter
from app.models.invoice import InvoiceDto, CreateInvoiceDto
from app.services.invoices_service import InvoicesService

router = APIRouter()


@router.get("", response_model=List[InvoiceDto])
def list_invoices() -> List[InvoiceDto]:
    return InvoicesService().get_all()


@router.get("/outstanding", response_model=List[InvoiceDto])
def list_outstanding() -> List[InvoiceDto]:
    return InvoicesService().get_outstanding()


@router.get("/{invoice_id}", response_model=InvoiceDto)
def get_invoice(invoice_id: str) -> InvoiceDto:
    return InvoicesService().get_by_id(invoice_id)


@router.post("", response_model=InvoiceDto, status_code=201)
def create_invoice(body: CreateInvoiceDto) -> InvoiceDto:
    return InvoicesService().create(body)
