const fher = {
    name: "Fher",
    age: 30,
    isDeveloper: true,
}

const joander = {
    name: "Joander",
    age: 28,
    isDeveloper: true,
    print() {
        console.log(`Hola, mi nombre es ${this.name} y tengo ${this.age} años.`);
    }
}

function persona(name, age, isDeveloper = true) {
    console.log("Hola, soy una función persona");
    this.name = name;
    this.age = age;
    this.isDeveloper = isDeveloper;
    this.print = function() {
        console.log(`Hola, mi nombre es ${this.name} y tengo ${this.age} años.`);
    }
}

const shopia = new persona("Shopia", 25, false);

console.log(fher);
console.log(joander);
console.log(shopia);

