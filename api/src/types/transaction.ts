export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  date: string;    // YYYY-MM-DD
  title: string;
  amount: number;
  type: TransactionType;
}

export interface CreateTransactionRequest {
  date: string;
  title: string;
  amount: number;
  type: TransactionType;
}

export interface ApiErrorResponse {
  error: string;
  details?: string[];
}