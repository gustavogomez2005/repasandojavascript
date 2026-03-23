let  obj = new XMLHttpRequest();
obj.open('get','./persona.json',true);
obj.responseType = 'json';
console.log(obj.status);
obj.onload = function(){
    if (obj.status === 200) {
        let datosJson = obj.response;
        let datoMostrar = document.getElementById('nombre2');
        datoMostrar.textContent = datosJson.nombre;
    }
    obj.send();
}

