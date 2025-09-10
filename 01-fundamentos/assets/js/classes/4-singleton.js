// Patron Singleton
// Un singleton es un patrón de diseño que restringe la instanciación de una clase a un único objeto.
// Esto es útil cuando se necesita exactamente un objeto para coordinar acciones a través del sistema.

class Singleton {
    // Propiedad estática para almacenar la instancia única de la clase
    static instance = null;

    // Constructor privado para evitar la creación de instancias desde fuera de la clase
    constructor() {
        if (Singleton.instance) {
            throw new Error("No se puede crear una nueva instancia de Singleton, ya existe una.");
        }
        Singleton.instance = this; // Asigna la instancia actual a la propiedad estática
    }

    // Método estático para obtener la instancia única de la clase
    // Las propiedades y métodos estáticos pertenecen a la clase en sí, no a las instancias de la clase.
    static getInstance() {
        if (!Singleton.instance) {
            Singleton.instance = new Singleton(); // Crea una nueva instancia si no existe
        }
        return Singleton.instance; // Devuelve la instancia única
    }
}
// Ejemplo de uso del patrón Singleton
const instance1 = new Singleton('Instance 1');
console.log(instance1); // Imprime la instancia única
const instance2 = new Singleton('Instance 2');
console.log(instance2); // Imprime la misma instancia única
// Verifica si ambas instancias son iguales
console.log(instance1 === instance2); // true, ambas son la misma instancia
const instance3 = Singleton.getInstance();