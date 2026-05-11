import { LicensedCar } from "../classes/licensedCar";
import { User } from "../classes/user";

function assert(condition: boolean, message: string) {
    if (!condition) {
        throw new Error(message);
    }
}

function runSpeedTicketTests() {
    const owner = new User("marco@example.com");
    const car = new LicensedCar("BMW", owner, 100);
    const initialBalance = owner.bankAccount.getBalance();

    console.log("Starting speed ticket tests...");

    car.accelerate(90);
    assert(car.speedTicket === 0, "Expected no fine when speed is below the limit.");
    assert(owner.bankAccount.getBalance() === initialBalance, "Expected account balance to remain unchanged when no fine is issued.");
    console.log("✔ No fine issued below speed limit");

    car.accelerate(20);
    assert(car.speedTicket === 300, "Expected one fine when speed exceeds the limit.");
    assert(owner.bankAccount.getBalance() === initialBalance - 300, "Expected the fine to be withdrawn from the bank account.");
    console.log("✔ Fine issued and withdrawn once above speed limit");

    car.accelerate(10);
    assert(car.speedTicket === 600, "Expected a second fine when accelerating again above the limit.");
    assert(owner.bankAccount.getBalance() === initialBalance - 600, "Expected the second fine to be withdrawn from the bank account.");
    console.log("✔ Second fine issued and withdrawn on continued speeding");

    console.log("All speed ticket tests passed.");
}

runSpeedTicketTests();
