// MOSTRAR DIFERENCIA ENTRE ASINCRONÍA Y SINCRONÍA
let numero;
numero = 1;
setTimeout(() => {
    numero = 3
}, 5000);

console.log(numero);