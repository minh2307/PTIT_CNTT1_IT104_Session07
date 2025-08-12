"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.id = id;
        this.name = name;
        this.speed = speed;
    }
    slowDown() {
        console.log("Tiến hành giảm tốc độ.");
    }
    speedUP() {
        console.log("Tiến hành tăng tốc độ");
    }
    showSpeed() {
        console.log(`Tốc độ đang là: ${this.speed}km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
}
let bicycle = new Bicycle("3djj", 24, 892, 5);
bicycle.showSpeed();
bicycle.slowDown();
bicycle.speedUP();
