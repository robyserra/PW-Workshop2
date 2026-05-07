export class Car {

    //Attributes
    public brand: string;
    private speed: number;

    //Constructor
    constructor(brandName: string, speed: number = 0) {
        this.brand = brandName;
        this.speed = speed;
    }

    //Methods
    accelerate(amount: number): void {
        this.speed += amount;
        console.log(`${this.brand} is now going at ${this.speed} km/h`);
    }

    get currentSpeed(): number {
        return this.speed;
    }

}