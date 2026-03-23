let textoAlarma = document.getElementById('txtencendido');

function tiempoCumplido() {
   textoAlarma.textContent = "ENCENDIDO";
    textoAlarma.style.color = "blue";
    alert(`su tiempo ha finalizado`);

}


function comenzarTiempo() {
    let segundosElegido = document.getElementById('tiempoElegido').value;
    let segundos = segundosElegido* 1000;
    setTimeout(tiempoCumplido, segundos);
}