// CREAR UNA ENTIDAD QUE PERMITA HACER LAS OPERACIONES DE CREAR
// Y LEER REGISTROS DE USUARIOS EN UN ARCHIVO JSON
import fs from "fs/promises";

// voy a querer guardar en un json

class UserManager{

    // MEJORAR LA SEMANA QUE VIENE, AL INICIAR, LA DEFINICION
    // DE ESTA CLASE Y LOS MÉTODOS, SEPARANDO MEJOR LAS FUNCIONALIDADES
    // DE CADA METODO
    async existsFile(){

        // A ESTE MÉTODO HAY QUE MEJORARLE EL HECHO DE QUE USA ASYMC/AWAIT
        // Y LAS LLAMADAS A THEN Y CATCH AL MISMO TIEMPO

        // me faltaba el return XD
        return fs.readFile("users.json", {encoding: "utf8"})
        .then((data)=> data)
        .catch(async (error)=> {
            if(error){
                await fs.writeFile("users.json", JSON.stringify([]), {encoding: "utf-8"} );
            }
        })
    }

    async createUser(user){
        const file = await this.existsFile();

        if(file){
            // NO ES LA MEJOR PRACTICA, PERO COMO EL RESULTADO DE LA
            // LECTURA VAMOS A VOLVER A GUARDARLO CON EL NUEVO USUARIO,
            // PODRÍAMOS USAR LET EN VEZ DE CONST PÁRA PODER SOBREESCRIBIR

            // NOTESE QUE ESTA LINEA VA A FUNCIONAR PERO CUESTA LEERLA
            // ASÍ QUE ES MEJOR HACERLA PASO A PASO
            // let users = JSON.parse(await fs.readFile("users.json", {encoding: "utf-8"}));

            let users = await fs.readFile("users.json", {encoding: "utf-8"});

            users = JSON.parse(user);

            // AGREGAMOS EL USUARIO
            users.push(user)

            // SOBREESCRIBIMOS A TEXTO
            users = JSON.stringify(users)

            await fs.writeFile("users.json", users, {encoding: "utf-8"})
        }
    }

    async getUsers(){
        const file = await this.existsFile()

        if(file){
            const users = await fs.readFile("users.json", {encoding: "utf-8"});
            return users;
        }
    }
}