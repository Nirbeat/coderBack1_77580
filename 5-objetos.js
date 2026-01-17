import { Animal } from "./4-clases.js";
// diferencia objeto literal y de clase
// instancia de clase
const animal = new Animal("macho", 30)

// objeto literal

const objeto1 = {

    genero : "macho",
    edad: 15,
    comer: ()=>{

    }
}

const objeto2 = {

    genero : "macho",
    edad: 15,
    comer: function(){

    }
}

const objeto3 = {

    genero : "macho",
    edad: 15
}