import { Router } from "express";
// import CartManager from "../dao/CartManager.js";
import { cartModel } from "../model/cartModel.js";

const router = Router();

router.get("/:cid", async (req, res) => {
    const { cid } = req.params;
    const cart = await cartModel.findById(cid).populate("products.product")
    // const cart = await new CartManager("carts.json").getCartById(cid);
    res.status(200).json(cart);
});
router.post("/", async (req, res) => {
    // const newCart = await new CartManager("carts.json").createCart();
    const newCart = await cartModel.create({});
    res.status(200).json({ message: "carrito creado", newCart });
});
router.post("/:cid/product/:pid", async (req, res) => {
    const { cid, pid } = req.params;
    // const updatedCart = await new CartManager("carts.json").addProductToCart(cid, pid);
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