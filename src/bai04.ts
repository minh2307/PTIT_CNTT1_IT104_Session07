abstract class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }

  displayInfo() {}
}

class Student extends Person {
  id: number;
  constructor(id: number, name: string) {
    super(name);
    this.id = id;
  }

  displayInfo(): void {
    console.log("id: " + this.id);
    console.log("name: " + this.name);
  }
}

let student = new Student(344, "minh");

student.displayInfo();

class Teacher extends Person {
  subject: string;
  constructor(name: string, subject: string) {
    super(name);
    this.subject = subject;
  }

  displayInfo(): void {
    console.log("name: " + this.name);
    console.log("subject: " + this.subject);
  }
}

let teacher = new Teacher("minh", "toán");

teacher.displayInfo();
