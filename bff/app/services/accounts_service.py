from typing import List, Optional
from fastapi import HTTPException
from app.models.account import AccountDto, CreateAccountDto
from app.repositories.accounts_repo import AccountsRepository


class AccountsService:
    def __init__(self) -> None:
        self._repo = AccountsRepository()

    def get_all(self, active_only: bool = False) -> List[AccountDto]:
        return self._repo.find_all(active_only=active_only)

    def get_by_id(self, account_id: str) -> AccountDto:
        account = self._repo.find_by_id(account_id)
        if not account:
            raise HTTPException(status_code=404, detail=f"Account {account_id} not found")
        return account

    def create(self, dto: CreateAccountDto) -> AccountDto:
        existing = self._repo.find_by_code(dto.code)
        if existing:
            raise HTTPException(status_code=422, detail=f"Account code {dto.code} already exists")
        return self._repo.create(dto)
