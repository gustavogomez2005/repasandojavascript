const numeros = [40,10,50,20,900, 70, 65, 48, 9, 36, 44, 360, 420];
const colores = ["rojo", "azul", "amarillo", "gris", "blanco", "verde", "verde manzana"];

document.writeln(`Numeros ${numeros}`);
document.writeln('<br>')
document.writeln(`Colores ${colores}`);
document.writeln('<br>');
document.writeln('<br>');

document.writeln(`Primer Numero ${numeros[0]}`);
document.writeln('<br>')
document.writeln(`Primer Color ${colores[0]}`);
document.writeln('<br>');
numeros[0] = 14;
document.writeln(`Numeros ${numeros}`);
document.writeln('<br>');
document.writeln('<br>');

// cantidad de elementos
document.writeln(`Cantidad de Numeros ${numeros.length}`);
document.writeln('<br>');
document.writeln(`Cantidad de Colores ${colores.length}`);
document.writeln('<br>');
document.writeln('<br>');


// ultimo elemento
document.writeln(`Ultimo Numero ${numeros[numeros.length - 1]}`);
document.writeln('<br>');
document.writeln(`Ultimo Color ${colores[colores.length - 1]}`);
document.writeln('<br>');
document.writeln('<br>');

// eliminar el ultimo elemento
numeros.pop();
document.writeln(`se eliminó el ultimo número ${numeros}`);
document.writeln('<br>');
colores.pop();
document.writeln(`se elimino el ultimo color ${colores}`);
document.writeln('<br>');
document.writeln('<br>');

// agregar un elemento al final
numeros.push(120);
document.writeln(`se agrego el numero 120 al final ${numeros}`);
document.writeln('<br>');
colores.push('celeste');
document.writeln(`se agrego el color celeste al final ${colores}`);
document.writeln('<br>');
document.writeln('<br>');


// agregar un elemento al inicio
numeros.unshift(200);
document.writeln(`se agrego el numero 200 al principio ${numeros}`);
document.writeln('<br>');
colores.unshift('marron');
document.writeln(`se agrego el color marron al principio ${colores}`);
document.writeln('<br>');
document.writeln('<br>');


// se elimina el primer elemento
numeros.shift();
document.writeln(`se elimina el primer numero ${numeros}`);
document.writeln('<br>');
colores.shift();
document.writeln(`se elimina el primer color ${colores}`);
document.writeln('<br>');
document.writeln('<br>');

// eliminar una parte del array
numeros.splice(1,3);
document.writeln(`se eliminan los numeros de la posicion 1 hasta la 3:  ${numeros}`);
document.writeln('<br>');
colores.splice(1,3);
document.writeln(`se eliminan los colores de la posicion 1 hasta la 3:  ${colores}`);
document.writeln('<br>');
document.writeln('<br>');


//  copiar un array
let cantidades = [100, 200, 500, 600, 800, 50, 1000, 2000, 90];
let copia = cantidades.slice(1, 5);
document.writeln(`array original ${cantidades}`);
document.writeln('<br>');
document.writeln(`array copiado ${copia}`);
document.writeln('<br>');
document.writeln('<br>');

// ordenar ascendentemente un array
numeros.sort((a,b)=>(a-b));
document.writeln(`numeros ordenados ascendentemente:  ${numeros}`);
document.writeln('<br>');
colores.sort();
document.writeln(`colores ordenador ascendentemente:  ${colores}`);
document.writeln('<br>');
document.writeln('<br>');

// ordenar descendentemente un array
numeros.reverse((a,b)=>(a-b));
document.writeln(`numeros ordenados Descendentemente:  ${numeros}`);
document.writeln('<br>');
colores.reverse();
document.writeln(`colores ordenador Descendentemente:  ${colores}`);
document.writeln('<br>');
document.writeln('<br>');




