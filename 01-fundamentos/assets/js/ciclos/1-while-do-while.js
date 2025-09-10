
const games = ['The Legend of Zelda', 'Super Mario Bros.', 'Metroid', 'Donkey Kong', 'Final Fantasy', 'Street Fighter'];
let i = 0; // Inicializa el contador

// El bucle while se utiliza para repetir un bloque de código mientras una condición sea verdadera.
// La sintaxis es: while (condición) { bloqueDeCódigo }
console.warn("While");
while (i < games.length) {
    // if (i === 2) {
    //    break; // Sale del bucle si el índice es 2
    // }

    // Incrementa el contador
    console.log(`Jugando: ${games[i]}`); // Imprime el juego actual
    if (i === 4) {
        i++; // Incrementa el contador para evitar un bucle infinito
        continue; // Salta la iteración si el índice es 4
    }
    i++;
    if (i === 3) {
        break; // Sale del bucle si el índice es 3
    }
}
console.warn("Fin del bucle while"); // Mensaje de fin del bucle

console.warn("Do-while");
// El bucle do-while es similar al while, pero garantiza que el bloque de código se ejecute al menos una vez.
let j = 0; // Inicializa el contador
do {
    console.log(`Jugando: ${games[j]}`); // Imprime el juego actual
    if (j === 3) {
        j++; // Incrementa el contador para evitar un bucle infinito
        continue; // Salta la iteración si el índice es 3
    }
    j++; // Incrementa el contador
} while (j < games.length); // Continúa mientras j sea menor que la longitud del arreglo
console.warn("Fin del bucle do-while"); // Mensaje de fin del bucle