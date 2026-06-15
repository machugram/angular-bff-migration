from typing import List
from fastapi import APIRouter, Query
from app.models.transaction import TransactionDto, CreateTransactionDto
from app.services.transactions_service import TransactionsService

router = APIRouter()


@router.get("", response_model=List[TransactionDto])
def list_transactions() -> List[TransactionDto]:
    return TransactionsService().get_all()


@router.get("/{txn_id}", response_model=TransactionDto)
def get_transaction(txn_id: str) -> TransactionDto:
    return TransactionsService().get_by_id(txn_id)


@router.post("", response_model=TransactionDto, status_code=201)
def create_transaction(body: CreateTransactionDto) -> TransactionDto:
    return TransactionsService().create(body)
