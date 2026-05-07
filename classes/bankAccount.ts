export class BankAccount {
  public ownerName: string;
  public balance: number;
 
  constructor(ownerName: string, balance: number) {
    this.ownerName = ownerName;
    this.balance = balance;
  }
 
  deposit(addedAmount: number) {
    this.balance += addedAmount;
  }
 
  withdraw(withdrawnAmount: number) {
    if(withdrawnAmount > 1000) {
        console.log("You cannot withdraw more than 1000.")
    } else {
        this.balance -= withdrawnAmount;
    }
  }
 
  getBalance(): number {
    return this.balance;
  }
}