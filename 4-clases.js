// ejemplo de clase con constructor, propiedades, y metodos
export class Animal{

    otraProp = "propiedad cualquiera"
    constructor(genero, edad){
        this.genero = genero;
        this.edad = edad;
    }

    comer(){
        console.log("mmmm que rico");
    }

    desplazarse(){

    }
}

const nuevoAnimal = new Animal("hembra", 10);
nuevoAnimal.comer()

// herencia de clases

class Perro extends Animal{
    constructor(nombre, genero, edad){
        super(genero, edad)
        this.nombre = nombre
    }
}

const mascota = new Perro("Luli", "hembra", 9);

mascota.comer()