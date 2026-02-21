import { Router, urlencoded } from "express";
import ProductManager from "../dao/ProductManager.js";
import { uploader } from "../utils.js";

const router = Router();

router.get("/", async (req, res) => {
    const products = await new ProductManager("products.json").getProducts();
    res.status(200).json(products);
});

router.get("/:pid", async (req, res) => {
    const { pid } = req.params;
    const product = await new ProductManager("products.json").getProductById(pid);
    res.status(200).json(product);
});

// ESTE ENDPOINT NOS PROCESA EL FORMULARIO
// PERO NECESITAMOS URLENCODED PARA QUE LO PUEDA LEER
router.post("/",
    urlencoded({extended:true}),
    // CAMBIAMOS EL NAME DEL CAMPO POR EL DEL FORMULARIO
    uploader.single("thumbnails"),
    async (req, res) => {
        const product = req.body;
        
        if(product.status == "on"){
            product.status = true
        }else{
            product.status = false
        }
        // PODEMOS ACCEDER AL ARCIHVO SUBIDO EN REQ.FILE
        // console.log(req.file)
        // HAY QUE SOBREESCRIBIR EL THUMBNAIL PARA QUE SE GUARDE
        product.thumbnails = "/images/" + req.file.filename;
        // HAY QUE CONSIDERAR, TAMBIÉN, QUE AL USAR FORMULARIO Y
        // REQUERIR LA IMAGEN, SI PROBAMOS CON JSON VA A DAR ERROR
        // AQUÍ ENTRAMOS EN PROBLEMAS REALES DE LA APLICACIÓN, QUE NO
        // ABORDAREMOS POR SER ESTOS EJERCICIOS DE PRUEBA
        const newProduct = await new ProductManager("products.json").createProduct(product);
        res.status(200).json({ message: "producto agregado", newProduct });
    });
router.put("/:pid", async (req, res) => {
    const update = req.body;
    const { pid } = req.params;
    const updatedProduct = await new ProductManager("products.json").updateProductById(pid, update);
    res.status(200).json({ message: "producto actualizado", updatedProduct });
});
router.delete("/:pid", async (req, res) => {
    const { pid } = req.params;
    const deletedProduct = await new ProductManager("products.json").deleteProductById(pid);
    res.status(200).json({ message: "producto borrado", deletedProduct });
});
export default router;