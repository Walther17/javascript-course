// const createPersona = (nombre, apellido) => {
// return {
//     nombre: nombre,
//     apellido: apellido,
// };
// };

// Las funciones también pueden ser declaradas como expresiones, lo que significa que se pueden asignar a variables
// Esta es una función flecha que crea un objeto persona con las propiedades nombre y apellido
const createPersona = (nombre, apellido) => ({ nombre, apellido });
 
// Llamada a la función createPersona con los argumentos "Walther" y "Olivo"
console.log(createPersona("Walther", "Olivo"));

// Las funciones pueden recibir un número variable de argumentos, lo que permite pasar cualquier cantidad de parámetros
// Esto se logra utilizando el objeto arguments, que es un arreglo-like que contiene todos los argumentos
function imprimirArgs() {
  return console.log(arguments);
}

imprimirArgs("dev", 21, true);

// Una función flecha que recibe un número variable de argumentos y los imprime en la consola
// Los argumentos se agrupan en un arreglo llamado args
const imprimirArgs2 = (...args) => {
  console.log(args);
  let [saludo, anioActual] = args; // Desestructuración del arreglo args
  console.log("Saludo:", saludo);
  return args;
};

imprimirArgs2("hola", 2024);
const [saludo, anioActual] = imprimirArgs2("Hello", 2025);

console.log({ saludo, anioActual });

const functionFlechaSinParams = () => {
  console.log("Esta es una función flecha sin parámetros");
  //console.log(arguments); // Esto no funcionará, ya que las funciones flecha no tienen el objeto arguments
  // Saldrá un error Uncaught ReferenceError: arguments is not defined 
  return "No hay parámetros";
}
functionFlechaSinParams();


// Deestructuración de argumentos

const cristiano = {
  nombre: "Cristiano",
  apellido: "Ronaldo",
  edad: 38,
  pais: "Portugal",
  posicion: "Delantero",
  club: "Al Nassr",
  titulos: 34,
  goles: 850,
  asistencias: 250,
  habilidades: {
    velocidad: 90,
    regate: 95,
    tiro: 98,
    pase: 85,
  }
};

// Función que imprime las propiedades del objeto jugador
// Esta función recibe un objeto jugador y desestructura sus propiedades para imprimirlas en la consola
const imprimeProps = ( player ) => {
  console.log("Nombre:", player.nombre);
  console.log("Apellido:", player.apellido);  
  console.log("Edad:", player.edad);
  console.log("País:", player.pais);
  console.log("Posición:", player.posicion);
  console.log("Club:", player.club);
 }

 imprimeProps(cristiano);

 // Aquellas propiedades que no existen en el objeto serán undefined
 const imprimeProps2 = ({ nombre, apellido, edad, pais, posicion = 'Delantero', club }) => {
  console.log("Nombre:", nombre);
  console.log("Apellido:", apellido);  
  console.log("Edad:", edad);
  console.log("País:", pais);
  console.log("Posición:", posicion);
  console.log("Club:", club);
 }

imprimeProps2(cristiano);