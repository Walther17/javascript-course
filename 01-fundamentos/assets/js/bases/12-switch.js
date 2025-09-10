
const dia = 6;

// El switch es una estructura de control que permite ejecutar diferentes bloques de código
// según el valor de una expresión. Es útil cuando se tienen múltiples condiciones que dependen del mismo valor.
// La sintaxis es: switch (expresión) { case valor1: bloque1; break; case valor2: bloque2; break; ... default: bloquePorDefecto; }
switch (dia) {
  case 0:
    console.log("Hoy es Domingo");
    break;
    case 1:     
    console.log("Hoy es Lunes");
    break;
    case 2:
    console.log("Hoy es Martes");
    break;
    case 3:
    console.log("Hoy es Miércoles");
    break;
    case 4:
    console.log("Hoy es Jueves");
    break;
    case 5:
    console.log("Hoy es Viernes");
    break;
    case 6:
    console.log("Hoy es Sábado");
    break;
    default:
    console.log("Día no válido");
    break;
}

