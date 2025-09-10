
const heroes = ['Batman', 'Superman', 'Spiderman', 'Ironman', 'Hulk'];

// El bucle for es una estructura de control que permite iterar sobre un bloque de código un número específico de veces.
// La sintaxis es: for (inicialización; condición; actualización) { bloqueDeCódigo }
console.warn("For");

for (let i = 0; i < heroes.length; i++) {
    console.log(`Heroe: ${heroes[i]}`); // Imprime el héroe actual
}

console.warn("Fin del bucle for"); // Mensaje de fin del bucle

console.warn("For in");
// El bucle for...in se utiliza para iterar sobre las propiedades enumerables de un objeto.
for (let i in heroes) {
    console.log(`Heroe: ${heroes[i]}`); // Imprime el héroe actual
    if (i === '2') {
        console.log(`Encontré al Heroe en la posición 2: ${heroes[i]}`); // Mensaje especial si se encuentra en la posición 2
        break; // Sale del bucle si se encuentra en la posición 2
    }
}
console.warn("Fin del bucle for in"); // Mensaje de fin del bucle

console.warn("For of");
// El bucle for...of se utiliza para iterar sobre los valores de un iterable (como un arreglo).
for (let heroe of heroes) {
    console.log(`Heroe: ${heroe}`); // Imprime el héroe actual
    if (heroe === 'Spiderman') {
        console.log("¡Encontré a Spiderman!"); // Mensaje especial si se encuentra a Spiderman
        break; // Sale del bucle si se encuentra a Spiderman
    }

    if (heroe === 'Hulk') {
        console.log("¡Hulk está aquí!"); // Mensaje especial si se encuentra a Hulk
        continue; // Salta la iteración si se encuentra a Hulk
    }
}
console.warn("Fin del bucle for of"); // Mensaje de fin del bucle