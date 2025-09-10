// JavaScript es un lenguaje interpretado, el intérprete lee línea por línea y ejecuta en tiempo real, sin embargo, 
// antes de ejecutar línea por línea hace un barrido de todo el contenido del archivo .js
// y crea un contexto de ejecución, donde se almacenan las variables y funciones,
// y se asignan los valores a las variables, esto se conoce como "hoisting"
// Si hay un error en el código, el intérprete se detiene y muestra el error en la consola.
// Esto sucede antes de ejecutar cualquier línea de código (es decir, en el barrido inicial), por lo que es importante
// revisar la consola del navegador para detectar errores.
// JavaScript es un lenguaje de programación de alto nivel, dinámico y débilmente tipado.
// Es un lenguaje de programación multipropósito, lo que significa que se puede utilizar para crear 
// aplicaciones web, aplicaciones móviles, aplicaciones de escritorio, juegos, etc.
// JavaScript es un lenguaje de programación orientado a objetos, basado en prototipos,
// lo que significa que se pueden crear objetos y heredar propiedades y métodos de otros objetos.

// JavaScript es un lenguaje de programación asíncrono, lo que significa que puede ejecutar
// código sin bloquear el hilo principal de ejecución, esto se logra mediante el uso de callbacks,
// promesas y async/await. Se ejecuta del lado del cliente (navegador) y del lado del servidor (Node.js).
// En el navegador, JavaScript se ejecuta dentro del contexto del objeto window,
// que representa la ventana del navegador y proporciona acceso a las propiedades y métodos del navegador.
// En Node.js, JavaScript se ejecuta fuera del navegador, en un entorno de ejecución diferente,
// que proporciona acceso a las propiedades y métodos del sistema operativo, archivos, red, etc.
// Los navegadores web más populares son Google Chrome, Mozilla Firefox, Microsoft Edge que ejecutan JavaScript
// utilizando motores de JavaScript como V8 (Chrome, Edge) y SpiderMonkey (Firefox y otros).

// Variables
let nombre = "Walther"; // Tienen alcance por bloques
var apellido = "Olivo"; // Tienen alcance global
const SEXO = "M"; // Alcance por bloque, no se puede reasignar.

let isDeveloper = true; // Boolean
isDeveloper = false; // Reasignación de la variable
// SEXO = "F"; // Error, no se puede reasignar una constante
let a = 10;
nombre = "s";

// Impresión de las variables en la consola
console.log("Nombre:", nombre);
console.log(`The name is ${nombre}`);
console.warn(`The name is ${nombre}`);
console.error(`The name is ${nombre}`);
console.info(`The name is ${nombre}`);

console.info({ a });
console.info([a]);

// Mostrar un mensaje en la consola con estilo
console.log("%c Hola mundo", "color:blue; font-size:20px; font-weight:bold; background-color:yellow; padding:5px; border-radius:5px;");
console.info("%c devJoander", "color:green;");
console.table({ nombre, apellido, SEXO });

// Tipos de Ingreso de información, poco utilizada actualmente, ya que se prefiere usar formularios HTML
// prompt, alert y confirm son funciones globales que vienen dentro del objeto window y permiten interactuar con el usuario en el navegador.
// prompt solicita al usuario que ingrese un valor, alert muestra un mensaje y confirm pregunta al usuario si está seguro de una acción.
// Estas funciones son útiles para pruebas rápidas o interacciones simples, pero no son recomendadas para
alert("Hello world!");
let goat = prompt("What is the goat?, Messi o CR7", "Default"); // Solicita al usuario que ingrese un valor, el segundo parámetro es el valor por defecto
console.log("Goat:", goat);
// confirm muestra un cuadro de diálogo con un mensaje y dos botones (Aceptar y Cancelar), devuelve true si el usuario hace clic en Aceptar, false si hace clic en Cancelar.
const seleccion = confirm("¿Estás seguro de que quieres salir?");
if (seleccion) {
  console.log("El usuario ha confirmado la acción.");
} else {
  console.log("El usuario ha cancelado la acción.");    
}

// window es el objeto global en el navegador, y document es una propiedad de window que representa el documento HTML cargado en el navegador.
console.log(window);
console.log(document);

// ¿Qué contiene el objeto window?
console.log(window.location); // Información sobre la URL actual
console.log(window.document); // Información sobre el documento HTML actual
console.log(window.navigator); // Información sobre el navegador
console.log(window.innerWidth); // Ancho de la ventana del navegador
console.log(window.innerHeight); // Alto de la ventana del navegador
console.log(window.localStorage); // Almacenamiento local del navegador
console.log(window.sessionStorage); // Almacenamiento de sesión del navegador
console.log(window.setTimeout); // Función para ejecutar código después de un tiempo específico

// Las variables que se inician con "let" y "const" tienen un alcance de bloque, lo que significa que solo son accesibles dentro del bloque donde se declaran.
// Las variables que se inician con "var" tienen un alcance global o de función, pueden
// ser accesibles fuera del bloque donde se declaran, pero si se declaran dentro de una función, solo son accesibles dentro de esa función.
// Sin embargo, es recomendable usar "let" y "const" para evitar problemas de alcance y mejorar la legibilidad del código.
// En JavaScript, cualquiera variable que no está inicializada será "undefined", lo que significa que no tiene un valor asignado.
console.log("Variable sin inicializar:", nickName); // undefined

// El objeto window es el objeto global en el navegador, sin embargo, en Node.js no existe el objeto window, ya que es un entorno de ejecución diferente.
// En Node.js, el objeto global es "global", y no tiene las mismas propiedades que el objeto window en el navegador.
console.log("Objeto global en Node.js:", global);