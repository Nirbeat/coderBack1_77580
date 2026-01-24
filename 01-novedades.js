// ES6

// IMPORTACIÓN DE MÓDULOS
// LO VEMOS CON EL PROYECTO TODO EL TIEMPO, TENGAN CALMA

// // VALORES POR DEFECTO EN LOS ARGUMENTOS DE FUNCIONES
// //SI ALGUN VALOR VA POR DEFECTO EN MULTIPLES ARGUMENTOS, DEBERIA IR ULTIMO
// function suma(num1, num2=2){
//     return num1 +num2;
// }

// suma(3)//SI NO PASO ARGUMENTOS TOMA LOS VALORES POR DEFECTO, DARIA 5

// // DESTRUCTURACION EN OBJETOS Y ARRAYS
// const obj = {nombre: "Maxi", edad: 36};
// const arr = [1,2,3,4,5]

// const {nombre, edad} = obj // es igual a const nombre = obj.nombre

// // console.log(nombre, edad)

// const [valor1, abc,,,valor5] = arr
// console.log(abc)

// SPREAD Y REST PARA ARRAYS

// const arr = [1,2,3,4]

// const [valor1, ...demasValores] = arr;

// console.log(demasValores)

// function suma(...numeros){
//     let result =0;

//     for(let i = 0; i<numeros.length; i++){
//         result+=numeros[i]
//     }

//     return result;
// }

// console.log(suma(2,1,5))

// PROMESAS EN REEMPLAZO DE CALLBACKS (ver asincronismo.js, callback.js, promesas.js)
// VER EJEMPLO DE "CALLBACK HELL" EN LAS DIAPOSITIVAS PARA ENTENDER EL PROBLEMA
// QUE SOLUCIONAN LAS PROMESAS

// -----------------------------------------------------------------
// ES7

// // OPERADOR EXPONENCIAL
// const num = 2;

// const cuadrado = Math.pow(2,2);
// const cubo = Math.pow(2,3);

// const cuadradoES7 = 2**2;

// console.log(cuadrado, cuadradoES7)

// METODO INCLUDES PARA ARRAY Y STRING
// const arr = [1,2,3,4,5];

// console.log(arr.includes(3, 3));

// const cadena = "hola";

// console.log(cadena.includes("ola", 2))
// -----------------------------------------------------------------
// ES8

// entries, keys y values de Object
// const persona = {nombre: "Maxi", edad: 36, trabajo: "profe en coderhouse"};

// console.log(Object.entries(persona))
// console.log(Object.keys(persona))
// console.log(Object.values(persona))

// // ASYNC AWAIT PARA PROMESAS
// const {promesa} = require("./04-promesas.js");

// async function funcionConPromesa() {
//     const resultado = await promesa.then(resultado=> resultado)
        
//     console.log(resultado)
//     return resultado;
// }

// funcionConPromesa()
// -----------------------------------------------------------------
// // ES9

// // SPREAD Y REST PARA OBJETOS
// const persona = {nombre: "Maxi", edad: 36, trabajo: "profe en coderhouse"};
// const copiaPersona1 = {
//     nombre: persona.nombre,
//     edad: persona.edad
// }
// // SPREAD => COPIA PROPIEDADES DENTRO DE UN OBJETO DENTRO DE OTRO
// const actualizacion = {apellido: "Martin"}
// const copiaPersona2 = {...persona}

// const personaActualizada = {...actualizacion, ...persona, trabajo: "coderhouse"}
// console.log(personaActualizada)

// // REST =>EXTRAE PROPIEDADES A OTRO OBJETO
// const {trabajo, ...demasPropiedades} = persona;

// console.log(demasPropiedades);
// -----------------------------------------------------------------
// ES10

// // trimStart y trimEnd
// const cadena = "        hola        "
// console.log(cadena.trimStart())
// console.log(cadena.trimEnd())

// // método flat para arrays
// const arr = [1,2,3,[4,5,6, [7,8,9, [10,11]]]];
// console.log(arr.flat(3));

// Object.fromEntries
// HACE LA REVERSA DE Object.entries
// -----------------------------------------------------------------
// ES11

// // IMPORT DINÁMICO

// function laQueSea(){
//     const {promesa} = require("./04-promesas.js");
// }

// // OPERADORES NULLISH (??)
// let numero = false;

// const copia1Numero = numero || 3; //este funciona para todos los falsies
// const copia2Numero = numero ?? 3; //este solo funciona contra null o undefined


// -----------------------------------------------------------------
// ES12

// // PROPIEDADES PRIVADAS DE CLASE
// class MiClase{
//     #prop = "valor"
//     constructor(prop2){
//         this.prop2 = prop2;
//     }

//     hacerAlgo(){

//     }

//     #metodoProtegido(){

//     }
// }

// const instancia = new MiClase()
// -----------------------------------------------------------------
// ES13

// // CAMPOS Y METODOS ESTATICOS
// class MiClase{
//     static prop = "valor"
//     constructor(prop2){
//         this.prop2 = prop2;
//     }

//     static hacerAlgo(){

//     }

//     #metodoProtegido(){

//     }
// }

// const instancia = new MiClase().


// // TOP LEVEL AWAIT (YA NO ES OBLIGATORIO ESTAR DENTRO DE UNA FUNCION)

// const {promesa} = require("./04-promesas.js");

// await promesa //esto ahora es valido por fuera de una funcion