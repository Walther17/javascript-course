
const elMayor = (a, b) =>{
    if (typeof a === "number" && typeof b === "number") {
        return a > b ? a : b; // Retorna el mayor de los dos números
    }  else {
        return "Los argumentos deben ser números"; // Retorna un mensaje de error si los argumentos no son números
    }
}
const resultadoMayor = elMayor(10, 5);
console.log("El mayor es:", resultadoMayor); // Imprime el mayor de los dos números

const tieneMembresia = (miembro) => miembro ? "Usuario tiene membresía" : "Usuario no tiene membresía"; // Retorna un mensaje según si el usuario tiene o no membresía
console.log(tieneMembresia(true)); // Imprime "Usuario tiene membresía"

const nota = 7;
const grado = nota >= 6 ? "A+" :
    nota >= 5 ? "A" :
    nota >= 4 ? "B" :
    nota >= 3 ? "C" :
    nota >= 2 ? "D" : "F"; // Asigna un grado según la nota
console.log("El grado es:", grado); // Imprime el grado cor respondiente
console.log({ nota, grado }); // Imprime un objeto con la nota y el grado
console.log("Fin del programa"); // Imprime un mensaje de fin de programa