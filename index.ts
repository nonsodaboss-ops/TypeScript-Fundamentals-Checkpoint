// Define an interface for a Vehicle with required properties and methods
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Define a Car class that implements the Vehicle interface
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor to initialize the Car's properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Method to start the car, implementing the start method from Vehicle interface
  start(): void {
    console.log("Car engine started");
  }
}

// Create an instance of the Car class
const myCar = new Car("Rolls Royce", "Phantom", 2024);

// Log the car's details to the console
console.log(`My car: ${myCar.make} ${myCar.model} (${myCar.year})`);

// Call the start method on the car instance
myCar.start(); // Logs: Car engine started
