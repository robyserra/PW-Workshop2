import { BankAccount } from "./bankAccount";

export class User {
    private _email!: string;
    private _bankAccount!: BankAccount;

    constructor(email: string) {
        this.email = email; // calls setter
        this.bankAccount = new BankAccount(email, 1000);
    }

    get email(): string {
        return this._email;
    }

    set email(value: string) {
        if (!value.includes("@")) {
            throw new Error("Invalid email address");
        }
        this._email = value;
    }

    get bankAccount(): BankAccount {
        return this._bankAccount;
    }

    set bankAccount(bankAccount: BankAccount) {
        this._bankAccount = bankAccount;
    }
}


