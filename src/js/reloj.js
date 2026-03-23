let textoAlarma = document.getElementById('txtencendido');
let sonido = document.getElementById('audioCaballo');

function tiempoCumplido() {
    textoAlarma.style.color = "blue";
    sonido.play();
    alert(`su tiempo ha finalizado`);

}


function comenzarTiempo() {
    let segundosElegido = document.getElementById('tiempoElegido').value;
    let segundos = segundosElegido* 1000;
    setTimeout(tiempoCumplido, segundos);
}

function comenzarReloj() {
    setInterval(tictac,1000);
}

function tictac() {
    let tiempoActual = new Date();
    let hora, min, seg;
    hora = String(tiempoActual.getHours()).padStart(2,0);
    min = String(tiempoActual.getMinutes()).padStart(2,0);
    seg = String(tiempoActual.getSeconds()).padStart(2,0);
    let txthora = `${hora}:${min}:${seg}`;
    textoAlarma.textContent = txthora;

}

