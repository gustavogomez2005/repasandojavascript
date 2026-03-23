document.getElementById('texto').addEventListener('keyup', caracteres);

 function caracteres (){
    let cantidad = document.getElementById('texto').value.length;
    let disponibles = 20 - parseInt(cantidad);
    document.getElementById('cantidad').innerHTML = disponibles;
    if (disponibles == 0) {
        alert("Cantidad de caracteres agotadas");
    }
}

function vaciar(control) {
    if (control) {
        control.value = "";
    }
}

