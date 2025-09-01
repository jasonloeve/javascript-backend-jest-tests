import { Bank } from '../src';

describe("Bank System", () => {
  let bank: Bank;

  beforeEach(() => {
    bank = new Bank();
  });

  test("create user with initial deposit > 0", () => {
    const jay = bank.createUser("Jay", 100);
    expect(jay.balance).toBe(100);
    expect(() => bank.createUser("Katerina", 0)).toThrow();
  });

  test("deposit and withdraw funds", () => {
    const jay = bank.createUser("Jay", 100);
    jay.deposit(50);
    expect(jay.balance).toBe(150);
    jay.withdraw(40);
    expect(jay.balance).toBe(110);
    expect(() => jay.withdraw(200)).toThrow("Insufficient funds");
  });

  test("transfer between users", () => {
    const jay = bank.createUser("Jay", 200);
    const katerina = bank.createUser("Katerina", 50);
    bank.transfer(jay, katerina, 100);
    expect(jay.balance).toBe(100);
    expect(katerina.balance).toBe(150);
  });

  test("customer can view and sort their own transaction history", () => {
    const jay = bank.createUser("Jay", 100);
    jay.deposit(50);
    jay.withdraw(20);

    const history = jay.getTransactionHistory();
    expect(history.length).toBe(3);
    expect(history[0].type).toBe("deposit");

    // Sort
    const sortedByAmount = jay.getTransactionHistory("amount");
    expect(sortedByAmount[0].amount).toBe(20);  // Min
    expect(sortedByAmount[2].amount).toBe(100); // Max
  });


  test("bank manager can see balance and all transactions", () => {
    const jay = bank.createUser("Jay", 200);
    const katerina = bank.createUser("Katerina", 100);
    bank.transfer(jay, katerina, 50);
    expect(bank.getTotalBalance()).toBe(300);
    expect(bank.getAllTransactions().length).toBeGreaterThan(0);
  });
});
