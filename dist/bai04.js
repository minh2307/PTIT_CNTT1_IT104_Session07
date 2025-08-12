"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() { }
}
class Student extends Person {
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log("id: " + this.id);
        console.log("name: " + this.name);
    }
}
let student = new Student(344, "minh");
student.displayInfo();
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log("name: " + this.name);
        console.log("subject: " + this.subject);
    }
}
let teacher = new Teacher("minh", "toán");
teacher.displayInfo();
