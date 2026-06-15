from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import accounts, transactions, invoices, contacts, reports, dashboard

app = FastAPI(
    title="Ledgerbook BFF",
    description=(
        "Backend-for-Frontend for the Ledgerbook Angular SPA. "
        "Aggregates domain service data into UI-shaped payloads. "
        "Data is served from mock JSON files that simulate downstream microservices."
    ),
    version="1.0.0",
    docs_url="/docs",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(accounts.router, prefix="/api/accounts", tags=["Accounts"])
app.include_router(transactions.router, prefix="/api/transactions", tags=["Transactions"])
app.include_router(invoices.router, prefix="/api/invoices", tags=["Invoices"])
app.include_router(contacts.router, prefix="/api/contacts", tags=["Contacts"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])


@app.get("/health", tags=["Health"])
def health() -> dict:
    return {"status": "ok", "service": "ledgerbook-bff"}
