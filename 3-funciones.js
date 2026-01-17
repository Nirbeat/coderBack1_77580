// // // ejemplo de funcion tradicional
// function sumar(){
//     const num1 = 2;
//     const num2 = 3;
    
//     console.log(num1+num2)
// }

// // // instrucciones repetitivas
// sumar();
// sumar();
// sumar();
// sumar();

// // la misma funcion como flecha
// const funcionDeSumar = ()=>1+1 //retorno implicito

// const resultado = funcionDeSumar();
// console.log(resultado);

// // argumentos en funciones
const sumar2Numeros = (num1, num2)=> num1 + num2

const resultadoSuma2 = sumar2Numeros(5,7);
const resultadoSuma2b = sumar2Numeros(1,3);
console.log(resultadoSuma2);
console.log(resultadoSuma2b);

// alcance (scope) de variables dentro y fuera de funciones
// en este caso num1 esta declarado dentro de la funcion, asi que fuera no se lee
console.log(num1)
function resta(){
    let num1 = 3;
    console.log(num1 - 1);
}