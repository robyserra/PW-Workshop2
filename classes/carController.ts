import { Car } from "./car";

const myCar = new Car('Volvo');
const mySecondCar = new Car('Tesla', 100);

myCar.accelerate(100);

myCar.brand = "Mercedes";
