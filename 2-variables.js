// uso de let, var y const
var numero = 12; //en desuso
let numero1 = 12; //preferible para primitivos y datos mutables
console.log(numero1)
numero1 = numero1 + 1;
console.log(numero1)
const numero2 = 14; //preferible para estructuras de datos y datos inmutables
console.log(numero2)
// numero2 = numero2 + 1; //hacer esto dara error
// console.log(numero2)

// tipos de dato primitivo
// numérico
let num = 1;
// cadena de texto
let cadena = "hola";
// booleano (verdadero/falso)
let booleano = true;
// indefinido
let indefinido = undefined;
// nulo
let nulo = null;


// objeto
const objeto = {
    propiedad: "valor inicial" //las propiedades son mutables
}
console.log(objeto)
objeto.propiedad = 3;

console.log(objeto)

// arrays
// los elementos del array son mutables
// este array tiene mas costo de procesamiento, mala práctica
const arrayVariado = [1, "dos", true, null, undefined, {propiedad: "valor"}];

// este es más óptimo
const arrayMismoTipo = [1,2,3]

// // template strings
const nombre = "maxi";

// console.log("hola " + nombre)
console.log(`hola ${nombre}`);