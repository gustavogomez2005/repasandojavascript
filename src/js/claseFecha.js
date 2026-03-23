const fechaActual = new Date();
console.log(fechaActual);

let div = document.createElement('div');
let p = document.createElement('p');
p.textContent = fechaActual;

div.appendChild(p)
let claseFecha = document.getElementById('claseFecha');
claseFecha.appendChild(div)

let nomdia = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
let dia = nomdia[fechaActual.getDay()];

let nommes = ["Enero", "Febrero","Marzo", "Abril","Mayo", "Junio","Julio", "Agosto","Septiembre", "Octubre","Noviembre", "Diciembre"]
let mes = nommes[fechaActual.getMonth()]

console.log(`hoy es ${fechaActual.getDate()}  de  ${fechaActual.getMonth()}  de  ${fechaActual.getFullYear()}`);
console.log(`hoy es ${dia}  de  ${mes}  de  ${fechaActual.getFullYear()}`);
