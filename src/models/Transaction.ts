export type TransactionType = 'deposit' | 'withdrawal' | 'transfer-in' | 'transfer-out';

export class Transaction {
  constructor(
    public type: TransactionType,
    public amount: number,
    public date: Date = new Date(),
    public metadata: Record<string, any> = {}
  ) {}
}
