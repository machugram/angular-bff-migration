export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'VOID';

export interface InvoiceLine {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  lineTotal: number;
  lineTax: number;
}

export interface Invoice {
  id: string;
  number: string;
  contactId: string;
  contactName: string;
  date: string;
  dueDate: string;
  status: InvoiceStatus;
  lines: InvoiceLine[];
  subtotal: number;
  taxTotal: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
  notes: string;
  createdAt: string;
}

export interface CreateInvoiceLineDto {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
}

export interface CreateInvoiceDto {
  contactId: string;
  date: string;
  dueDate: string;
  lines: CreateInvoiceLineDto[];
  notes?: string;
}
