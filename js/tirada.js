function sacarTresCartas() {
    const cartasTirada = [];
    while (cartasTirada.length < 3){
        const posicion = Math.floor(Math.random() * cartas.length);
        const carta = cartas[posicion];
        if (!cartasTirada.includes(carta)) {
            cartasTirada.push (carta)
        }
    }
    return cartasTirada;
}

const botonTirada = document.getElementById("boton-tirada");
const zonaTirada = document.getElementById("tirada");

botonTirada.addEventListener("click", () => {
    zonaTirada.innerHTML=  "";

    const tirada = sacarTresCartas();

    tirada.forEach((carta) => {
        zonaTirada.innerHTML += `<div class="carta"><h2>${carta.nombre}</h2><p>${carta.pregunta}</p></div>`;
    });
});

function probarTiradas () {
    for (let i = 0; i < 1000; i++) {
        const tirada = sacarTresCartas();
        const sinRepetir = new Set(tirada);

        if (sinRepetir.size !== 3) {
            console.log("Error: carta repetida en la tirada", i, tirada);
        }
    }
    console.log("Prueba terminada");
}