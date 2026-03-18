class Persona{
    constructor(ape, nom, edad, direc, tel){
        this.ape = ape,
        this.nom = nom,
        this.edad = edad,
        this.direc = direc,
        this.tel = tel
    }

    trabaja(){
        return "trabaja en alvarez hnos";
    }

    estudia(){
        return "estudia toda la noche";
    }
}

const greg = new Persona("venezolano", "gregory", 19, "av. belgrano 1299", "1145326577");
document.writeln(`${greg.ape}, ${greg.nom} tiene ${greg.edad} y se domicilia en ${greg.direc}, su número de telefeno es ${greg.tel}`);
document.writeln(`<br>`);
document.writeln(`${greg.trabaja()}`)
document.writeln(`<br>`);
document.writeln(`<br>`);

const moli = new Persona("Molinari", "Alicia", 63, "Villegas 4676", "1166690704");
document.writeln(`${moli.ape}, ${moli.nom} tiene ${moli.edad} y se domicilia en ${moli.direc}, su número de telefeno es ${moli.tel}`);
document.writeln(`<br>`);
document.writeln(`${moli.trabaja()}`)
document.writeln(`<br>`);
document.writeln(`<br>`);
