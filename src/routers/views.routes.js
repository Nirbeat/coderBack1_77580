import { Router } from "express";
import ProductManager from "../dao/ProductManager.js";

const router = Router();

router.get("/", async (req, res) => {
    res.render("index", {
        nombre: "Maxi",
        styles: {
            main: "/css/main.css"
        }
    })
});

router.get("/tienda", async (req, res) => {

    const products = await new ProductManager("products.json").getProducts();
    res.render("products", {
        products,
        styles: {
            main: "/css/main.css",
            tienda: "/css/tienda.css"
        }
    })
});

// CREAMOS LA RUTA PARA EL FORMULARIO
router.get("/create-product", async(req, res) => {
    res.render("product-form");
})
export default router;