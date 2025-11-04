interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}
class car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}
const mycar = new car("Toyota", "Corolla", 2022);
console.log(mycar);
myCar.start();
