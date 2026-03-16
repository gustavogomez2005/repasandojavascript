const numeros = [40,10,50,20];
const colores = ["rojo", "azul", "amarillo"];

document.writeln(`Numeros ${numeros}`);
document.writeln('<br>')
document.writeln(`Colores ${colores}`);
document.writeln('<br>');
document.writeln(`Primer Numero ${numeros[0]}`);
document.writeln('<br>')
document.writeln(`Primer Color ${colores[0]}`);
document.writeln('<br>');
numeros[0] = 14;
document.writeln(`Numeros ${numeros}`);
document.writeln('<br>');

// cantidad de elementos
document.writeln(`Cantidad de Numeros ${numeros.length}`);
document.writeln('<br>');
document.writeln(`Cantidad de Colores ${colores.length}`);
document.writeln('<br>');


// ultimo elemento
document.writeln(`Ultimo Numer ${numeros[numeros.length - 1]}`);
document.writeln('<br>');
document.writeln(`Ultimo Color ${colores[colores.length - 1]}`);
document.writeln('<br>');

