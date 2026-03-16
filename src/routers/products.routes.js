import { Router, urlencoded } from "express";
import { productModel } from "../model/productModel.js";
import { uploader } from "../utils.js";

const router = Router();

router.get("/", async (req, res) => {
    // AGREGAMOS FILTRO DE CATEGORIA PARA VER INDEXADO
    const products = await productModel.find({ category: "Indumentaria" })
        .explain("executionStats");
    res.status(200).json(products);
});

// AGREGO UNA RUTA NUEVA PARA MOSTRAR ALGUN EJEMPLO DE AGGREGATION
// PARA GENERAR UN REPORTE DE REPOSICION DE STOCK

router.get("/stock", async (req, res) => {
    const stock = await productModel.aggregate(
        [
            {
                $match: {
                    stock: { $lt: 10 }
                }
            },
            {
                $project: {
                    title: "$title",
                    stock: "$stock",
                    category: "$category"
                }
            },
            {
                $group: {
                    _id: "$category",
                    products: {
                        $push: {
                            title: "$title",
                            stock: "$stock"
                        }
                    }
                }
            },
            {
                $merge: {
                    into: "stock_reports",
                }
            }
        ])
    res.status(200).json(stock);
})


router.get("/:pid", async (req, res) => {
    const { pid } = req.params;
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
        const newProduct = await productModel.create({ ...product, thumbnails: req.file?.filename || "" });
        // IMPORTACION DINAMICA, PUESTO QUE SOLO VAMOS A USAR EN ESTE
        // ENDPOINT EL SOCKET, NO TIENE SENTIDO QUE SE IMPORTE
        // EN TODO EL ROUTER
        (await import("../app.js")).socketServer.emit("new-product", newProduct);
        res.status(200).json({ message: "producto agregado", newProduct });
    });

router.put("/:pid", async (req, res) => {
    const update = req.body;
    const { pid } = req.params;
    const updatedProduct = await productModel.findByIdAndUpdate(pid, update);
    res.status(200).json({ message: "producto actualizado", updatedProduct });
});
router.delete("/:pid", async (req, res) => {
    const { pid } = req.params;
    const deletedProduct = await productModel.findByIdAndDelete(pid);
    res.status(200).json({ message: "producto borrado", deletedProduct });
});
export default router;