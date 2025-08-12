"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(this.name);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gau gau");
    }
}
let cat = new Cat("mèo");
cat.printName();
cat.makeNoise();
let dog = new Dog("chó");
dog.printName();
dog.makeNoise();
