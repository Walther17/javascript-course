let a = 3;

// La estructura if-else se utiliza para tomar decisiones en el código
// Si la condición es verdadera, se ejecuta el bloque de código dentro del if

if (a > 2) {
  console.log("a > 2");
} else {
  console.log("a < 2");
}

console.log("Fin del programa");

let hoy = new Date();
console.log("Hoy es ", hoy);
let dia = hoy.getDay();

console.log("Hoy es día: ", dia);

const dias = {
  0: "Domingo",
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
};

const dias2 = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

console.log(dias[dia]);
console.log(dias2[dia]);
