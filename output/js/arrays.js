"use strict";

var numeros = [40, 10, 50, 20];
var colores = ["rojo", "azul", "amarillo"];
document.writeln("Numeros ".concat(numeros));
document.writeln('<br>');
document.writeln("Colores ".concat(colores));
document.writeln('<br>');
document.writeln("Primer Numero ".concat(numeros[0]));
document.writeln('<br>');
document.writeln("Primer Color ".concat(colores[0]));
document.writeln('<br>');
numeros[0] = 14;
document.writeln("Numeros ".concat(numeros));
document.writeln('<br>');

// cantidad de elementos
document.writeln("Cantidad de Numeros ".concat(numeros.length));
document.writeln('<br>');
document.writeln("Cantidad de Colores ".concat(colores.length));
document.writeln('<br>');

// ultimo elemento
document.writeln("Ultimo Numer ".concat(numeros[numeros.length - 1]));
document.writeln('<br>');
document.writeln("Ultimo Color ".concat(colores[colores.length - 1]));
document.writeln('<br>');