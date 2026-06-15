from decimal import Decimal
from typing import List, Optional
from fastapi import HTTPException
from app.models.transaction import TransactionDto, CreateTransactionDto
from app.repositories.transactions_repo import TransactionsRepository


class TransactionsService:
    def __init__(self) -> None:
        self._repo = TransactionsRepository()

    def get_all(self) -> List[TransactionDto]:
        return self._repo.find_all()

    def get_recent(self, limit: int = 10) -> List[TransactionDto]:
        return self._repo.find_recent(limit)

    def get_by_id(self, txn_id: str) -> TransactionDto:
        txn = self._repo.find_by_id(txn_id)
        if not txn:
            raise HTTPException(status_code=404, detail=f"Transaction {txn_id} not found")
        return txn

    def create(self, dto: CreateTransactionDto) -> TransactionDto:
        total_debit = sum(line.debit for line in dto.lines)
        total_credit = sum(line.credit for line in dto.lines)
        if total_debit != total_credit:
            raise HTTPException(
                status_code=422,
                detail=f"Transaction does not balance: debits={total_debit}, credits={total_credit}",
            )
        if len(dto.lines) < 2:
            raise HTTPException(status_code=422, detail="A journal entry requires at least 2 lines")
        return self._repo.create(dto)
