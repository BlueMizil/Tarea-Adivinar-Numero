const secreto = Math.floor(Math.random() * 10) + 1;

const intentosMax = 3;
const usados = [];

function yaUsado(numero, lista) {
    return lista.includes(numero);
}

function esValido(numero) {
    return !isNaN(numero) && numero >= 1 && numero <= 10;
}

let intentosUsados = 0;
let gano = false;

while (intentosUsados < intentosMax && !gano) {

    const entrada = prompt(`Intento ${intentosUsados + 1} de ${intentosMax}: Ingresa un numero entre 1 y 10:`);

    if (entrada === null) {
        alert("Juego cancelado.");
        break;
    }

    const numero = parseInt(entrada);

    if (!esValido(numero)) {
        alert("Por favor, ingresa un número válido entre 1 y 10.");
        continue;
    }

    if (yaUsado(numero, usados)) {
        alert(`Ya has usado el numero ${numero}. Intenta con otro.`);
        continue;
    }

    usados.push(numero);
    intentosUsados++;

    document.getElementById('historial').innerHTML = `Intentos usados: ${usados.join(', ')}`;

    if (numero === secreto) {
        alert(`Adivinaste!`);
        gano = true;
    } else {
        const restantes = intentosMax - intentosUsados;
        if (restantes > 0) {
            alert(`Incorrecto. Te quedan ${restantes} intento(s)`);
        }
    }
}

if (!gano && intentosUsados === intentosMax) {
    alert(`Perdiste! El número secreto era ${secreto}.`);
}