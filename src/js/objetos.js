let Auto = 
{
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2023,
    color: 'Rojo',
    tipo: 'sedan',
    radio: ["Horizonte", "Aspen", "Rock & pop"]
}


document.writeln(`Creación del objeto Auto`);
document.writeln(`<br>`);
document.writeln(`Marca: ${Auto.marca}`);
document.writeln(`<br>`);
document.writeln(`Modelo: ${Auto.modelo}`);
document.writeln(`<br>`);
document.writeln(`Color: ${Auto.color}`);
document.writeln(`<br>`);
document.writeln(`Año: ${Auto.anio}`);
document.writeln(`<br>`);
document.writeln(`Tipo: ${Auto.tipo}`);
document.writeln(`<br>`);
document.writeln(`Radio: ${Auto.radio}`);
document.writeln(`<br>`);

Auto.anio = 1999;
document.writeln(`<br>`);
document.writeln(`Año: ${Auto.anio}`);
document.writeln(`<br>`);


