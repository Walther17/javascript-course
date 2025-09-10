class Person {
    
    name;
    age;
    static _conteo = 0; // Propiedad estática para contar instancias de la clase

    static get conteo() {
        return Person._conteo ; // Método getter para acceder al conteo de instancias
    }

    constructor(name, age) {
        this.name = name;
        this.age = age;
        Person._conteo++; // Incrementa el conteo de instancias cada vez que se crea una nueva instancia
    }
    
    greet() {
        console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
    }

    // Getter y Setter para acceder y modificar el nombre de la persona
    // Los getters y setters permiten acceder y modificar propiedades de una manera controlada.
    // Un getter es una función que se utiliza para obtener el valor de una propiedad,
    get getName() {
        return this.name;
    }

    // Un setter es una función que se utiliza para establecer el valor de una propiedad,
    set setName(name) {
        this.name = name.toUpperCase(); // Convierte el nombre a mayúsculas antes de asignarlo
    }
}


const person1 = new Person("Joander", 22);  
console.log(person1);

person1.greet(); // Invoca el método greet para saludar

const nombre = person1.getName
console.log(`Nombre obtenido: ${nombre}`); // Imprime el nombre obtenido

person1.setName = "walther"; // Usa el setter para cambiar el nombre
console.log(`Nombre modificado: ${person1.getName}`); // Imprime el nombre

const person2 = new Person("Walther", 23);

console.log(person2);
console.log(`Total instances created: ${Person._conteo}`); // Imprime el total de instancias creadas
console.log(`Total instances created: ${Person.conteo}`); // Usa el getter para obtener el total de instancias creadas


class Heroe extends Person {
    alterEgo;
    edadReal;

    constructor(name, age, alterEgo) {
        super(name, age); // Llama al constructor de la clase padre (Person)
        this.alterEgo = alterEgo;
        this.edadReal = age;
    }

    // Sobrescribe el método greet de la clase padre
    greet() {
        console.log(`Hello, I'm ${this.name}, but my real name is ${this.alterEgo} and I'm ${this.edadReal} years old.`);
    }
}


const heroe1 = new Heroe("Bruce Wayne", 35, "Batman");
console.log(heroe1);
heroe1.greet(); // Invoca el método greet sobrescrito para saludar
console.log(`Total instances created: ${Person.conteo}`); // Imprime el total