export type TransactionStatus = 'DRAFT' | 'POSTED' | 'VOID';

export interface TransactionLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  reference: string;
  status: TransactionStatus;
  createdAt: string;
  lines: TransactionLine[];
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
}

export interface CreateTransactionLineDto {
  accountCode: string;
  description: string;
  debit: number;
  credit: number;
}

export interface CreateTransactionDto {
  date: string;
  description: string;
  reference: string;
  lines: CreateTransactionLineDto[];
}
