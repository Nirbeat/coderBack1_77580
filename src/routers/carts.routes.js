import { Router } from "express";
import CartManager from "../dao/CartManager.js";

const router = Router();

router.get("/:cid", async(req, res) => {
    const {cid} = req.params;
    const cart = await new CartManager("carts.json").getCartById(cid);
    res.status(200).json(cart);
});
router.post("/", async(req, res) => {
    const newCart = await new CartManager("carts.json").createCart();
    res.status(200).json({message: "carrito creado", newCart});
});
// SEMÁNTICAMENTE, MÁS QUE POST DEBERÍA SER PUT
router.post("/:cid/product/:pid", async(req, res) => {
    const {cid, pid} = req.params;
    const updatedCart = await new CartManager("carts.json").addProductToCart(cid,pid);
    res.status(200).json({message: "carrito actualizado", updatedCart});
});
export default router;