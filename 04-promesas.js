// EJEMPLO DE PROMESA QUE PROHIBE DIVIDIR POR CERO
const promesa = new Promise((resolucion, rechazo)=>{
    // dividimos el primero por el segundo;
    const num1 = "a";
    const num2 = 0;

    if(isNaN(num1) || isNaN(num2)){
        resolucion("no se permiten strings o caracteres")
    }
    if(num2 == 0){
        rechazo("no se puede dividir por cero");
    }else{
        rechazo(num1/num2);
    }
});

promesa
.then((resultado)=> console.log(`el resultado de la division es ${resultado}`))
.catch((error)=> console.log(error))

module.exports = {
    promesa
}