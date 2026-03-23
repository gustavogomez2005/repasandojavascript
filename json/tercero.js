let datosJson;

fetch('./persona.json')
    .then(resp => resp.json())
    .then((salida)=>{
        datosJson = salida;
        let muestroNombre = document.getElementById('nombre3');
        muestroNombre.textContent = datosJson.nombre;
    })
    .catch(function (codigoError) {
        alert(`este es el error: ${codigoError}`)
    })