let a = 10;
let b = 22;

a = 30; // Cambiando el valor de a


console.log(a + b);

// En JavaScript, todo es un objeto, excepto los tipos primitivos como números, cadenas, booleanos, null, undefined, symbol y bigint.
// Los primitivos se pasan por valor y los objetos se pasan por referencia (en realidad, la referencia se pasa por valor).
// Esto significa que cuando se asigna un objeto a una variable, la variable no contiene el objeto en sí, sino una referencia a él.
// Por lo tanto, si se modifica el objeto a través de una variable, el cambio se reflejará en todas las variables que hacen referencia al mismo objeto.

let juan = { nombre: "Juan" }; // Se crea un objeto en memoria y se asigna su referencia a la variable juan
console.log(juan);

// Aquí let ana = { juan } crea un nuevo objeto con una propiedad "juan" que apunta al mismo objeto que la variable juan
// Esto NO es una copia del objeto, solo una propiedad que referencia al mismo objeto.
// Si modificamos juan.nombre, también veremos ese cambio en ana.juan.nombre (y viceversa).

// En cambio, si usamos el operador de propagación (spread) ... para crear una copia superficial,
// obtenemos un nuevo objeto con las mismas propiedades, pero separado del original.
// Así podemos modificar la copia sin afectar al original.

let ana = { ...juan }; 
ana.nombre = "Ana";

console.log({ ana, juan });


// Ahora, veamos un ejemplo de cómo se pueden modificar los objetos pasados por referencia en una función.
// En este caso, se crea una función que recibe un objeto y modifica una de sus propiedades.

// Si usamos el operador de propagación ({...persona}) en el parámetro,
// estamos creando una copia superficial del objeto y modificándola, por lo tanto,
// el objeto original NO será afectado.

// Si queremos modificar directamente el objeto original, debemos pasar el objeto tal cual,
// sin hacer copia con spread.

const cambiaNombre = ({...persona}, nuevoNombre) => {
    persona.nombre = nuevoNombre; // Modifica el objeto original
    console.log("Nombre cambiado a:", persona.nombre);
    return persona; // Retorna el objeto modificado
};

let peter = { nombre: "Peter" };
let tony = cambiaNombre(peter, "Tony");

console.log({ peter, tony });

