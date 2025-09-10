// Los Arreglos son una estructura de datos que
// permiten almacenar un grupo de elementos, por lo general del mismo tipo, sin embargo,
// en JavaScript un arreglo puede tener elementos de distintos tipos.

const array = new Array(10); // Declaración de un arreglo, es poco común hacerlo así en js, se define con 10 elementos vacíos.
console.log("array", array);
console.log("array", [...array]); // Esto copia el contenido actual
const arr = []; // Arreglo vacío, es la forma más común de declarar un arreglo en JavaScript
array.push("devJoander", "cr7"); // inserción de elementos al final del arreglo
console.log("arr", arr);
arr.push("devJoander", "cr7"); // inserción de elementos al final del arreglo
console.log("arr", arr);

let videoJuegos = ["Mario 3", "Megaman", "FIFA", 'Call of Duty']; // Declaración de un arreglo con elementos
console.log("videoJuegos[0]", videoJuegos[0]);
console.log("videoJuegos[1]", videoJuegos[1]);
console.log("videoJuegos[2]", videoJuegos[2]); 
let arregloCosas = [
  true,
  "devJoander",
  21,
  3 - 1,
  function () {
    console.log("Hola mundo");  
  },
  { a: 1, b: 2, c: 3 },
  () => {},
  ["x", "Spiderman", "z", 2, 22, 222, ["cr7", "messi"]],
  "cr7",
];
console.log(arregloCosas);

console.log(arregloCosas[7][3]);
console.log('Cristiano ', arregloCosas[7][6][0]);

// El .length es una propiedad que nos indica la cantidad de elementos que tiene el arreglo
console.log("arregloCosas.length", arregloCosas.length); // Retorna la cantidad
console.log("arregloCosas[0]", arregloCosas[0]); // Retorna el primer elemento del arreglo
console.log("arregloCosas.at(-1)", arregloCosas.at(-1)); // Returns the item located at the specified index. Si el índice es negativo, cuenta desde el final del arreglo.

let lastElementArregloCosas = arregloCosas[arregloCosas.length - 1]; // Acceso al último elemento del arreglo

console.log("lastElementArregloCosas: ", lastElementArregloCosas);

console.log("lastElementArregloCosas", arregloCosas.length - 1);

arregloCosas.unshift("DD", "DD", "DD", "cr7"); // inserción de elementos al inicio del arreglo

// Iteración de un arreglo con forEach, se puede usar para recorrer los elementos del arreglo
videoJuegos.forEach((elemento, indice, arr) => {
  console.warn(elemento);
});

videoJuegos.push("Zelda", "Metroid"); // inserción de elementos al final del arreglo
console.log("videoJuegos", videoJuegos);
console.log(arregloCosas);

videoJuegos.unshift("Final Fantasy", "Street Fighter"); // inserción de elementos al inicio del arreglo
console.log("videoJuegos", videoJuegos);

let elementEli = arregloCosas.pop(); // elimina el último elemento del arreglo y devuelve el elemento, en caso de que no haya elementos, devuelve undefined
console.log(elementEli);

console.log(arregloCosas);

let elementsEli = arregloCosas.splice(1, 2); // Elimina dos elementos desde la posición 1 y devuelve los elementos eliminados
// El primer parámetro es la posición desde donde se empieza a eliminar, el segundo parámetro es la cantidad de elementos a eliminar
console.log("elementsEli", elementsEli);
console.log({ elementsEli, arregloCosas });

let posicionCr7 = arregloCosas.indexOf("cr7"); // Busca el índice o posición del elemento "cr7" en el arreglo, si no lo encuentra, devuelve -1
// Si el elemento se encuentra más de una vez, devuelve la primera posición encontrada.
// Puedes pasar un segundo parámetro para indicar desde qué posición empezar a buscar.
if (posicionCr7 !== -1) {
  console.log("El elemento 'cr7' se encuentra en la posición:", posicionCr7);
}
console.log({ posicionCr7 });
