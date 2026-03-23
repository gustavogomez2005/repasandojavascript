let textoAlarma = document.getElementById('txtencendido');
let sonido = document.getElementById('audioCaballo');

function tiempoCumplido() {
   textoAlarma.textContent = "ENCENDIDO";
    textoAlarma.style.color = "blue";
    sonido.play();
    alert(`su tiempo ha finalizado`);

}


function comenzarTiempo() {
    let segundosElegido = document.getElementById('tiempoElegido').value;
    let segundos = segundosElegido* 1000;
    setTimeout(tiempoCumplido, segundos);
}