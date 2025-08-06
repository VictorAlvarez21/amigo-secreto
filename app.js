// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];
let listaElement = document.getElementById('listaAmigos');
let resultadoElement = document.getElementById('resultado');

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor ingresa un nombre válido.');
        return;
    }

    if (listaAmigos.includes(nombre)) {
        alert('Este nombre ya fue agregado.');
        input.value = '';
        return;
    }

    listaAmigos.push(nombre);
    mostrarLista();
    input.value = '';
}

function mostrarLista() {
    listaElement.innerHTML = '';
    listaAmigos.forEach((nombre) => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaElement.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaAmigos.length < 2) {
        alert('Debes ingresar al menos 2 nombres.');
        return;
    }

    // Crear una copia de la lista para el sorteo
    const amigosOriginales = [...listaAmigos];
    const amigosSorteados = [...listaAmigos];

    // Algoritmo para asegurar que nadie se asigne a sí mismo
    let exitoso = false;
    let intentos = 0;

    while (!exitoso && intentos < 10) {
        amigosSorteados.sort(() => Math.random() - 0.5);
        exitoso = amigosOriginales.every((amigo, i) => amigo !== amigosSorteados[i]);
        intentos++;
    }

    if (!exitoso) {
        alert('No se pudo generar un sorteo válido. Intenta de nuevo.');
        return;
    }

    resultadoElement.innerHTML = '';
    amigosOriginales.forEach((amigo, i) => {
        const li = document.createElement('li');
        li.textContent = `${amigo} ➡️ ${amigosSorteados[i]}`;
        resultadoElement.appendChild(li);
    });
}
