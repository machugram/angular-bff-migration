from typing import List
from fastapi import APIRouter, Query
from app.models.account import AccountDto, CreateAccountDto
from app.services.accounts_service import AccountsService

router = APIRouter()


@router.get("", response_model=List[AccountDto])
def list_accounts(active_only: bool = Query(False)) -> List[AccountDto]:
    return AccountsService().get_all(active_only=active_only)


@router.get("/{account_id}", response_model=AccountDto)
def get_account(account_id: str) -> AccountDto:
    return AccountsService().get_by_id(account_id)


@router.post("", response_model=AccountDto, status_code=201)
def create_account(body: CreateAccountDto) -> AccountDto:
    return AccountsService().create(body)
