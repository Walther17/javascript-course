class Rectangulo {
    // Se utilizan propiedades privadas para encapsular los datos
    // Las propiedades privadas se definen con el prefijo # y no son accesibles fuera de la clase.
    #height = 0; // Propiedad privada para la altura
    #width = 0;  // Propiedad privada para el ancho

    constructor(height, width) {
        this.#height = height;
        this.#width = width;
    }

    // Método público para calcular el área del rectángulo
    area() {
        return this.#height * this.#width;
    }

    // Método público para calcular el perímetro del rectángulo
    perimeter() {
        return 2 * (this.#height + this.#width);
    }
}

const rect = new Rectangulo(10, 5);
console.log(`Área del rectángulo: ${rect.area()}`); // Imprime el área del rectángulo
console.log(`Perímetro del rectángulo: ${rect.perimeter()}`); //