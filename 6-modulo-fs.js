// VAMOS A USAR EL MÓDULO FS PARA CREAR Y LEER ARCHIVOS
// EN SU VERSION ASINCRONA SIN PROMESAS, RECIBE UN CALLBACK, USADO
// PARA MANEJAR EL ERROR Y, EN CASOS, ALGUNA OPERACION MAS
import fs from "fs";
import fsPromises from "fs/promises";

// fs.writeFile("archivo.txt",
//     "hola chicos, los saludo desde el archivo",
//     { encoding: "utf-8" },
//     (error) => {
//         console.log(error)
//     })

// fs.readFile("archivo.txt", { encoding: "utf-8" }, (error, data) => {
//     console.log(data)
// })
// EN SUS METODOS SINCRONOS, NO RECIBE CALLBACK, PERO ESTAMOS SIN
// SEGURO ANTE LA APARICIÓN DE ERRORES

// EL MODULO FS TIENE SU VERSION CON PROMESAS, USARLO SIEMPRE QUE SE
// PUEDA
// fsPromises.writeFile("archivo.txt", "hola chicos, los saludo con Promises", {encoding : "utf-8"})
// .then((arg)=> console.log(arg))
// .catch((error)=> console.log(error));

// const texto = await fsPromises.readFile("archivo.txt", {encoding : "utf-8"});

// console.log(texto);
// ESTAREMOS USANDO ESTE MÓDULO PARA HACER NUESTRAS PRIMERAS PERSISTENCIAS
// DE DATOS EN EL EJERCICIO PROPUESTO
