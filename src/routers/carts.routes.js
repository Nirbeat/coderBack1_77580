import { Router } from "express";
import { cartModel } from "../model/cartModel.js";

const router = Router();

router.get("/:cid", async (req, res) => {
    const { cid } = req.params;
    const cart = await cartModel.findOne({ _id: cid })
    // .populate("products.product");
    res.status(200).json(cart);
});
router.post("/", async (req, res) => {
    const newCart = await cartModel.create({});
    res.status(200).json({ message: "carrito creado", newCart });
});
router.post("/:cid/product/:pid", async (req, res) => {
    // ESTO PUEDE HACERSE CON UNA UNICA CONSULTA PERO ES 
    // BASTANTE COMPLICADO PARA UN NIVEL INICIAL
    const { cid, pid } = req.params;

    // let cart = await cartModel.findOneAndUpdate(
    //     { _id: cid, "products.product": pid },
    //     { $inc: { "products.$.quantity": 1 } }, // Incrementa en 1 la cantidad del producto encontrado
    //     { new: true }
    // );
    const cart = await cartModel.findById(cid);
    let products = cart.products;

    if (!products.find((product) => product.product == pid)) {
        products.push({ product: pid, quantity: 1 });
    } else {
        const product = products.find((product) => product.product == pid);
        product.quantity += 1;
    }

    const updatedCart = await cartModel.findByIdAndUpdate(cid, cart);
    res.status(200).json({ message: "carrito actualizado", updatedCart });
});
export default router;