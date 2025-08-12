import { Account, SavingAccount } from "./bai07";

class CheckingAccount extends Account {
  private overdraftLimit: number;

  constructor(
    accountNumber: string,
    initialBalance: number,
    overdraftLimit: number
  ) {
    super(accountNumber, initialBalance);
    this.overdraftLimit = overdraftLimit;
  }

  public withdraw(amount: number): void {
    if (amount <= 0) {
      console.log("Số tiền rút phải lớn hơn 0");
      return;
    }
    if (this.balance - amount < -this.overdraftLimit) {
      console.log("Vượt quá hạn mức thấu chi");
      return;
    }
    this.balance -= amount;
    this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
  }
}

let myChecking = new CheckingAccount("987654", 1000, 500);

myChecking.deposit(300);
myChecking.withdraw(1100);
myChecking.withdraw(600);
myChecking.withdraw(200);

myChecking.showHistory();
