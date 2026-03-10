import { Router, urlencoded } from "express";
// import ProductManager from "../dao/ProductManager.js";
import { productModel } from "../model/productModel.js";
import { uploader } from "../utils.js";

const router = Router();

router.get("/", async (req, res) => {
    // const products = await new ProductManager("products.json").getProducts();
    const products = await productModel.find({});
    res.status(200).json(products);
});

router.get("/:pid", async (req, res) => {
    const { pid } = req.params;
    // const product = await new ProductManager("products.json").getProductById(pid);
    const product = await productModel.findById(pid)
    res.status(200).json(product);
});

router.post("/",
    urlencoded({ extended: true }),
    uploader.single("thumbnails"),
    async (req, res) => {
        console.log(req.headers["content-type"])
        const product = req.body;
        if (product.status == "on") {
            product.status = true
        } else {
            product.status = false
        }
        // PARA EVITAR ERRORES AL ENVIAR JSON, SOLO EXTRAEMOS EL
        // NOMBRE DEL ARCHIVO SI LA DATA VIENE EN FORMATO DISTINTO

        if (req.headers["content-type"] != "application/json") product.thumbnails = "/images/" + req.file.filename;

        // const newProduct = await new ProductManager("products.json").createProduct(product);
        const newProduct = await productModel.create(product);
        // IMPORTACION DINAMICA, PUESTO QUE SOLO VAMOS A USAR EN ESTE
        // ENDPOINT EL SOCKET, NO TIENE SENTIDO QUE SE IMPORTE
        // EN TODO EL ROUTER
        (await import("../app.js")).socketServer.emit("new-product", newProduct);
        res.status(200).json({ message: "producto agregado", newProduct });
    });

router.put("/:pid", async (req, res) => {
    const update = req.body;
    const { pid } = req.params;
    // const updatedProduct = await new ProductManager("products.json").updateProductById(pid, update);
    const updatedProduct = await productModel.findByIdAndUpdate(pid, update);
    res.status(200).json({ message: "producto actualizado", updatedProduct });
});
router.delete("/:pid", async (req, res) => {
    const { pid } = req.params;
    // const deletedProduct = await new ProductManager("products.json").deleteProductById(pid);
    const deletedProduct = await productModel.findByIdAndDelete(pid);
    res.status(200).json({ message: "producto borrado", deletedProduct });
});
export default router;