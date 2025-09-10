// Una función es un bloque de código reutilizable que realiza una tarea específica
// Esto es muy útil para evitar repetir código y hacer que tu programa sea más modular y fácil de mantener.

// Las funciones pueden recibir parámetros y devolver valores, lo que las hace muy versátiles.
// En JavaScript, las funciones son objetos de primera clase, lo que significa que pueden ser
// asignadas a variables, pasadas como argumentos a otras funciones y retornadas desde otras funciones.
// Las funciones siempre retornan un valor, incluso si no se especifica un valor de retorno, en cuyo caso retornan undefined.
// Las funciones se pueden declarar de varias maneras, incluyendo declaraciones de función, expresiones de función y funciones flecha.

// Declaración de una función
// Una función se declara con la palabra clave "function", seguida del nombre de la función,
function saludar() {
  console.log("Hola mundo");
}
saludar();

// También se pueden declarar funciones anónimas, que no tienen un nombre específico
// Estas funciones se pueden asignar a variables o pasar como argumentos a otras funciones.
// Función anónima asignada a una variable
let saludarAnonimo = function () {
  console.log("Hola mundo desde una función anónima");
};
saludarAnonimo();

function saludar2(name) {
  console.log("Hola mundo! querido: " + name);
}

saludar2("Cristiano Ronaldo");
saludar2(4);
saludar2(true);
// Las funciones pueden recibir múltiples parámetros, que son variables locales dentro de la función

function suma(num1, num2) {
  console.log(num1 + num2);
}
// La función suma recibe dos parámetros y los suma
suma(2, 3); // Llamada a la función con dos números
suma("2", "3"); // Llamada a la función con dos strings, JavaScript los concatena

function suma2(num1, num2) {
  console.log('arguments', arguments); // Imprime los argumentos pasados a la función
  if (typeof num1 !== 'number' || typeof num2 !== 'number') { 
    console.error("Los argumentos deben ser números");
    return; // Sale de la función si los argumentos no son números
  }
  return num1 + num2; // Retorna la suma de los dos números 
}

let resultado = suma2(2, 3); // Llamada a la función y asignación del resultado a una variable
console.log("Resultado de la suma:", resultado); // Imprime el resultado en la consola
// Las funciones también pueden ser declaradas como expresiones, lo que significa que se pueden asignar a variables
let suma3 = function (num1, num2) {
  return num1 + num2; // Retorna la suma de los dos números
};
let resultado2 = suma3(5, 7); // Llamada a la función y asignación del resultado a una variable
console.log("Resultado de la suma3:", resultado2); // Imprime el resultado en la consola


// Funciones de flecha o también conocidas como funciones lamda
// Las funciones flecha son una forma más concisa de escribir funciones en JavaScript.
// Se declaran con la sintaxis de flecha (=>) y no tienen su propio contexto de this, lo que las hace ideales para funciones de callback.
// Las funciones flecha son especialmente útiles cuando se trabaja con métodos de arreglos como map,
// Son una forma más concisa de escribir funciones en JavaScript
saludarFlecha = () => {
  console.log("Hola mundo desde una función flecha");
}
saludarFlecha(1, -1, 'Hola mundo'); // Llamada a la función flecha, se pueden pasar múltiples argumentos, pero no se usan dentro de la función
const resultadoSaludarFlecha = saludarFlecha(); // Llamada a la función flecha sin argumentos
console.log("Resultado de la función flecha:", resultadoSaludarFlecha); // Imprime el resultado en la consola, que será undefined porque no hay retorno


// Función flecha con parámetros
const saludarFlechaConParametros = (nombre) => {
  console.log(`Hola ${nombre}`);
}

// Llamada a la función flecha con un parámetro
saludarFlechaConParametros("Messi");

// Función flecha con retorno implícito
const resta = (n1, n2) => {
  let r = n1 - n2;
  return r;
};

const multiplicar = (n1, n2) => {
  if (typeof n1 !== 'number' || typeof n2 !== 'number') {
    console.error("Los argumentos deben ser números");
    return; // Sale de la función si los argumentos no son números
  }else if (n1 === 0 || n2 === 0) {
    console.warn("Uno de los argumentos es cero, el resultado será cero");
    return 0; // Retorna cero si alguno de los argumentos es cero
  }else{
    return n1 * n2; // Retorna el producto de los dos números
  }
}

multiplicar(2, 3); // Llamada a la función multiplicar con dos números
multiplicar("2", "3"); // Llamada a la función multiplicar con dos strings, JavaScript los concatena
console.log("Resultado de la multiplicación:", multiplicar(0, 0)); 

// Función flecha con retorno implícito
// Si la función solo tiene una línea de código, se puede omitir el bloque de código
const sum = (n1, n2) => n1 + n2;

// Creación de una función que retorna un número aleatorio, simplificando el código con la sintaxis de flecha => Math.random()
const numRamdom = () => Math.random();

console.log(numRamdom());
console.log(resta(2, 22));
