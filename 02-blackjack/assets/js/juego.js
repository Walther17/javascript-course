console.log("Hello from juego.js");

(() => {
    "use strict";
    console.log("js")
    // Código dentro de una función para evitar variables globales
    // Con esto se evita la contaminación del espacio de nombres global y se mejora la encapsulación del código.
    // Es una buena práctica envolver el código en una función autoejecutable para evitar conflictos con otras variables o funciones en el espacio global.
    // Por ejemplo, si se usa una variable llamada "deck" en este archivo, no habrá conflictos con otras variables llamadas "deck" en otros archivos.
    // Si una variable no se define y se usa en el espacio global, puede causar errores o comportamientos inesperados en el código, con use strict se evita esto.
    // "use strict" es una directiva que activa el modo estricto en JavaScript
    // Si no se usa "use strict", las variables se crean en el objeto global (window en el navegador)
    // y pueden causar conflictos con otras variables o funciones con el mismo nombre.
    // Esto es especialmente importante en proyectos grandes o cuando se usan librerías de terceros.
    // Se denomina como el patrón Módulo, y es una buena práctica para mantener el código limpio y evitar conflictos.

    let deck = [];
    const tipos = ["C", "D", "H", "S"],// Corazones, Diamantes, Treboles, Picas
          especiales = ["A", "J", "Q", "K"]; // As, J, Q, K

    let puntosJugador = 0,
        puntosComputadora = 0;

    

    const btnPedir = document.querySelector("#btnPedir"),
            btnDetener = document.querySelector("#btnDetener"),
            btnNuevo = document.querySelector("#btnNuevo");

    const divCartasJugador = document.querySelector("#player-carta"),
            divCartasComputadora = document.querySelector("#computer-carta"),
            puntosHtml = document.querySelectorAll("small");

    const inicializarJuego = () => {
        deck = crearDeck();
    }

    const crearDeck = () => {

        deck = []; // Reiniciar el deck

        for (let i = 2; i <= 10; i++) {
            for (const tipo of tipos) {
                deck.push(i + tipo);
            }
        }

        for (const tipo of tipos) {
            for (const especial of especiales) {
                deck.push(especial + tipo);
            }
        }

        deck = _.shuffle(deck); // Mezclar el deck usando lodash
        return deck;
    }

  

    const pedirCarta = () => {
        if (deck.length === 0) {
            throw "No hay cartas en el deck";
        }
        return deck.pop();
    }

    const valorCarta = (carta) => {
        const valor = carta.substring(0, carta.length - 1); // Obtener el valor de la carta (sin el tipo)
        return isNaN(valor) ? (valor === "A" ? 11 : 10) : parseInt(valor); // Asignar valores especiales
    }

    // Eventos

    const turnoComputadora = (puntosMinimos) => {
        do {
            const carta = pedirCarta();
            puntosComputadora = puntosComputadora + valorCarta(carta);
            puntosHtml[1].innerText = puntosComputadora;

            // <img class="carta" src="assets/cartas/2C.png">
            const imgCarta = document.createElement("img");
            imgCarta.src = `assets/cartas/${carta}.png`; // 3H, JD
            imgCarta.classList.add("carta");
            imgCarta.alt = carta;
            divCartasComputadora.append(imgCarta);

            if (puntosMinimos > 21) {
                break;
            }
        } while ((puntosComputadora < puntosMinimos) && (puntosMinimos <= 21));

        setTimeout(() => {

            if (puntosComputadora === puntosMinimos) {
                console.warn("Empate");
                alert("Empate");
            } else if (puntosMinimos > 21) {
                alert("Perdiste");
            } else if (puntosComputadora > 21) {
                console.warn("Ganaste");
                alert("Ganaste");
            } else {
                console.log("Ganaste");
                alert("Computadora ha ganado");
            }
        }, 100);
    }

    btnPedir.addEventListener("click", () => {
        console.log("Pedir carta");
        const carta = pedirCarta();
        console.log(carta);
        const valor = valorCarta(carta);
        puntosJugador = puntosJugador + valor;
        console.log("Puntos jugador:", puntosJugador);
        puntosHtml[0].innerText = puntosJugador;
        // <img class="carta" src="assets/cartas/2C.png">
        const imgCarta = document.createElement("img");
        imgCarta.src = `assets/cartas/${carta}.png`; // 3H, JD
        imgCarta.classList.add("carta");
        imgCarta.alt = carta;
        divCartasJugador.append(imgCarta);
        if (puntosJugador > 21) {
            console.warn("Perdiste");
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            turnoComputadora(puntosJugador);
        } else if (puntosJugador === 21) {
            console.log("Ganaste");
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            turnoComputadora(puntosJugador);
        }
        console.log({ valor });
    });

    btnDetener.addEventListener("click", () => {
        console.log("Detener");
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora(puntosJugador);
    });

    btnNuevo.addEventListener("click", () => {
        console.log("Nuevo juego");
        inicializarJuego();
        //deck = crearDeck();
        puntosJugador = 0;
        puntosComputadora = 0;
        puntosHtml[0].innerText = 0;
        puntosHtml[1].innerText = 0;
        divCartasJugador.innerHTML = "";
        divCartasComputadora.innerHTML = "";
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    });
})();

// Minified js https://www.toptal.com/developers/javascript-minifier