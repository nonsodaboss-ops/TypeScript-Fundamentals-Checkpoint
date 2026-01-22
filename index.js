// Define a Car class that implements the Vehicle interface
var Car = /** @class */ (function () {
    // Constructor to initialize the Car's properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Method to start the car, implementing the start method from Vehicle interface
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of the Car class
var myCar = new Car("Rolls Royce", "Phantom", 2024);
// Log the car's details to the console
console.log("My car: ".concat(myCar.make, " ").concat(myCar.model, " (").concat(myCar.year, ")"));
// Call the start method on the car instance
myCar.start(); // Logs: Car engine started
