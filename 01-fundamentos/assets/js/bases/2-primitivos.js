// Datos primitivos
// En JavaScript, los tipos de datos primitivos son los siguientes:

// Boolean            - true or false
// Null               - Sin valor
// Undefined          - Una variable declarada que aún no se le asigna un valor
// Number             - Integers, floats, etc
// String             - Cadenas de carácteres
// Symbol             - Es un valor único que no es igual a ningún otro valor
// BigInt             - Enteros grandes, más allá del límite de Number
// Object             - Colección de propiedades y métodos, no es un tipo primitivo, pero se usa comúnmente en JavaScript

// En JavaScript, los tipos de datos primitivos son inmutables, lo que significa que no se pueden cambiar una vez creados.
// Por ejemplo, si se crea un número primitivo, no se puede cambiar su valor directamente, sino que se debe crear un nuevo número con el nuevo valor.
// En este ejemplo se muestra una variable que almacena un valor primitivo de tipo string, JavaScript detecta automáticamente
// el tipo de dato y lo asigna a la variable.
let nombre = "Walther"; // String
let apellido = 'Olivo'; // String
let saludo = `Hola, ${nombre} ${apellido}`; // Template String, permite interpolación de variables
console.log(saludo); // Imprime el saludo en la consola
let age = 22; // Number
let isDeveloper = true; // Boolean  
let salario = 900.01; // Variable de tipo number
console.log("Salario:", salario);
let nickName = undefined; // Undefined, variable declarada pero no inicializada
let swinning;
let haveGirlFriend = null;
let symbolLast = Symbol("&/");

console.log(nombre);
console.log(apellido);

console.log(typeof age);

console.log(swinning);

console.log(haveGirlFriend);

console.log(typeof symbolLast);
console.log(symbolLast);
