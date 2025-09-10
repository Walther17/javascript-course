// Un objeto literal en JavaScript es una estructura que permite crear un objeto directamente
// usando una notación de llaves {} para definir pares clave-valor

const persona = {
  nombre: "Juan",
  edad: 30,
  saludar: function () {
    console.log("Hola");
  },
  coordenadas: {
    lat: 3.4,
    alt: -22.3,
  },
  works: [
    "Developer",
    "Designer",
    "Manager",
  ]
  ,
  nickNames: [
    "dev",
    true,
    {
      d: 2,
      e: 2,
    },
  ],
  'ultimo-nickName': "devJoander",
  // Se pueden agregar propiedades con nombres que contengan espacios o caracteres especiales usando comillas
};

// Acceso a las propiedades del objeto literal
console.log("persona", persona);  
console.log("persona.nombre", persona.nombre);
console.log("persona.edad", persona.edad);
console.log("persona.saludar", persona.saludar());
console.log("persona.coordenadas", persona.coordenadas);
console.log("Saludo: ", persona.saludar());
console.log("Latitud: ", persona.coordenadas.lat);
console.log("Altitud: ", persona.coordenadas.alt);
// Acceso a propiedades anidadas
console.log("Coordenadas: ", persona["coordenadas"]);
console.log("Coordenadas: ", persona["coordenadas"]["alt"]);
console.log("Works.chef: ", persona.works[0]);
console.log("NickNames: ", persona.nickNames[2].d);
console.log("Last NickName:", persona.nickNames[persona.nickNames.length - 1]);
console.log("Ultimo NickName:", persona['ultimo-nickName']);


// Más detalles
// Se pueden agregar nuevas propiedades al objeto literal después de su creación
persona.apellido = "Perez";
// Delete permite eliminar una propiedad del objeto literal
delete persona.saludar;

console.log('Object persona: ', persona);

// Contruyendo un arreglo por cada par clave valor del objeto literal
const keys = Object.keys(persona);
console.log("Keys:", keys);
// Construyendo un arreglo de valores del objeto literal
const entriesPares = Object.entries( persona );
console.log( entriesPares ); 

// Object.freeze() previene que se agreguen, eliminen o modifiquen propiedades del objeto
// Esto es útil para mantener la integridad del objeto y evitar cambios no deseados.
Object.freeze( persona );
persona.color = 'White';
persona.nombre = 'Pedro';       // ❌ No cambia

// Esto tendrá efecto porque freeze previene la adición de nuevas propiedades, sin embargo, no previene la modificación de propiedades existentes
console.log("persona después de congelar:", persona);
persona.coordenadas.alt = 100;  // ✅ Esto sí funciona

//Object.freeze() solo congela el objeto superficialmente, no congela las propiedades anidadas si estas son objetos.
console.log("Coordenadas después de congelar:", persona.coordenadas);
const propierties = Object.getOwnPropertyNames( persona );
const values = Object.values( persona );

console.log( 'properties', propierties );
console.log( 'values', values );
