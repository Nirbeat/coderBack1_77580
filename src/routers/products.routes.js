import { Router } from "express";
import ProductManager from "../dao/ProductManager.js";
import { uploader } from "../utils.js";

const router = Router();

router.get("/", async (req, res) => {
    // A CADA MANAGER LE VA A TOCAR ESPECIFICAR LA RUTA DEL ARCHIVO
    // EN EL CONSTRUCTOR
    // SE PUEDE MEJORAR CREANDO UNA INSTANCIA GENERAL, PERO ME GUSTA ASÍ
    const products = await new ProductManager("products.json").getProducts();
    res.status(200).json(products);
});

router.get("/:pid", async (req, res) => {
    const {pid} = req.params;
    const product = await new ProductManager("products.json").getProductById(pid);
    res.status(200).json(product);
});

// ESTO LO COMPLETAMOS LA CLASE QUE VIENE CON EL FORMULARIO
router.post("/", uploader.single("file"), async (req, res) => {
    const product = req.body;
    const newProduct = await new ProductManager("products.json").createProduct(product);
    res.status(200).json({message : "producto agregado", newProduct});
});
router.put("/:pid", async (req, res) => {
    const update = req.body;
    const {pid} = req.params;
    const updatedProduct = await new ProductManager("products.json").updateProductById(pid,update);
    res.status(200).json({message: "producto actualizado", updatedProduct});
});
router.delete("/:pid", async (req, res) => {
    const {pid} = req.params;
    const deletedProduct = await new ProductManager("products.json").deleteProductById(pid);
    res.status(200).json({message: "producto borrado", deletedProduct});
});
export default router;