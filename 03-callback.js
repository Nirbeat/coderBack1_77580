// CREACION MANUAL DEL METODO MAP COMO FUNCION Y COMO MÉTODO
// un callback es un argumento de una función que es también una función
const arr = [1,2,3]

// const doble = arr.map(
//     function(){
//     return valor*2;
// });

// console.log(doble);

function map(array, callback){
    let result = [];

    for(let i =0; i<array.length; i++){
        const operacion = callback(array[i]);
        result.push(operacion);
    }

    return result;
}

const doble = map(arr, (value)=> value*2);

console.log(doble);