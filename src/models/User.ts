import { Transaction } from './Transaction';

export class User {
  public balance: number;
  public transactions: Transaction[] = [];

  constructor(public name: string, initialDeposit: number) {
    if (initialDeposit <= 0) throw new Error("Initial deposit must be greater than zero");
    this.balance = initialDeposit;
    this.transactions.push(new Transaction('deposit', initialDeposit));
  }

  // Transfer-in
  deposit(amount: number) {
    if (amount <= 0) throw new Error("Deposit must be greater than zero");
    this.balance += amount;
    this.transactions.push(new Transaction('deposit', amount));
  }

  // Transfer-out
  withdraw(amount: number) {
    if (amount <= 0) throw new Error("Withdrawal must be greater than zero");
    if (amount > this.balance) throw new Error("Insufficient funds");
    this.balance -= amount;
    this.transactions.push(new Transaction('withdrawal', amount));
  }

  getTransactionHistory(sortBy: keyof Transaction = 'date'): Transaction[] {
    return [...this.transactions].sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return -1;
      if (a[sortBy] > b[sortBy]) return 1;
      return 0;
    });
  }
}
