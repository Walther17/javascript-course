class Person {
  name;
  lastName;
  age;

 
  constructor(name, age, lastName) {
    this.name = name;
    this.age = age;
    this.lastName = lastName;
  }

  constructor2(name, age) {
    this.name = name;
    this.age = age;
    this.lastName = "Default Last Name"; // Valor por defecto si no se proporciona lastName
  }
    // Método para saludar
    greet() {
        console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
    }
}


const person1 = new Person("Joander", 22, "Doe");
console.log(person1);

const person2 = new Person("Walther", 23, "Smith");
console.log(person2);

// Uso de constructores múltiples
const person3 = new Person("Alice", 30); // Usando el segundo constructor
console.log(person3);