import { Car } from "./car";
import { User } from "./user";

export class LicensedCar extends Car {

    private _owner!: User;
    public speedLimit: number;
    protected _speedTicket: number;

    constructor(brand: string, owner: User, speedLimit: number = 120) {
        super(brand);
        this.owner = owner;
        this.speedLimit = speedLimit;
        this._speedTicket = 0;
    }

    get owner() {
        return this._owner;
    }

    set owner(owner: User){
        this._owner = owner;
    }

    get speedTicket() {
        this.checkSpeedTicket();
        return this._speedTicket;
    }

    checkSpeedTicket() {
        if(this.currentSpeed > this.speedLimit) {
            const fine = 300;
            this._speedTicket += fine;
            this.owner.bankAccount.withdraw(fine); // Homework - Withdraw the fine from the owner's bank account when a ticket is issued
        }
    }

}

