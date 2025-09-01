import { User } from './User';
import { Transaction } from './Transaction';

export class Bank {
  private users: User[] = [];

  createUser(name: string, initialDeposit: number): User {
    const user = new User(name, initialDeposit);
    this.users.push(user);
    return user;
  }

  transfer(sender: User, recipient: User, amount: number) {
    if (amount <= 0) throw new Error("Transfer must be greater than 0");
    if (amount > sender.balance) throw new Error("Insufficient funds");

    sender.balance -= amount;
    sender.transactions.push(new Transaction('transfer-out', amount, new Date(), { to: recipient.name }));

    recipient.balance += amount;
    recipient.transactions.push(new Transaction('transfer-in', amount, new Date(), { from: sender.name }));
  }

  getTotalBalance(): number {
    return this.users.reduce((sum, c) => sum + c.balance, 0);
  }

  getAllTransactions(sortBy: keyof Transaction = 'date'): Transaction[] {
    return this.users.flatMap(c => c.transactions).sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return -1;
      if (a[sortBy] > b[sortBy]) return 1;
      return 0;
    });
  }
}
