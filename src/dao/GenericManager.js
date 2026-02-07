import fs from "fs";

// ESTO ES UN MÁXIMO DE ABSTRACCIÓN
// USO UNA CLASE GENÉRICA CON LOS MPETODOS SÍNCRONOS DE FS PARA ASEGURAR
// LA EXISTENCIA DE LOS ARCHIVOS DONDE SE VA A GUARDAR LA DATA
export class GenericManager {

    constructor(path) {
        this.filePath = path;

        if(!fs.existsSync(this.filePath)){
            fs.writeFileSync(path, JSON.stringify([]), {encoding: "utf-8"});
        }
    }
}