import { Router } from "express";
import { productModel } from "../model/productModel.js";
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

    const { page = 1 } = req.query;
    // SINTAXIS DE PAGINATE (FILTRO, {LIMITE,PAGINA})
    // LOS DATOS DE LA PAGINACION HAY QUE SACARLOS DE LA URL
    // EL LIMITE, QUIZAS, PUEDE HARDCODEARSE
    const pagination = await productModel.paginate({}, {
        limit: 10,
        page: page,
        lean: true
    })

    console.log(pagination)
    // AGREGAR PAGINADO
    res.render("products", {
        pagination,
        styles: {
            main: "/css/main.css",
            tienda: "/css/tienda.css"
        }
    })
});

router.get("/create-product", async (req, res) => {
    res.render("product-form");
})
export default router;