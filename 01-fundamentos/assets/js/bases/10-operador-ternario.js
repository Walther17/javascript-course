// Entra a un sitio web y verifica si está abierto o cerrado
// Utiliza el operador ternario para determinar si el local está abierto o cerrado

// El operador ternario es una forma concisa de escribir una expresión condicional
// La sintaxis es: condición ? valorSiVerdadero : valorSiFalso
const dia = 6;
const horaActual = 11;

let horaApertura;
let mensaje;

horaApertura = ([0, 6].includes(dia)) ? 9 : 11; // Si es sábado o domingo, la apertura es a las 10
mensaje = (horaActual >= horaApertura) ? "El local está abierto" : "El local está cerrado, hoy  abrimos a las " + horaApertura + " horas";