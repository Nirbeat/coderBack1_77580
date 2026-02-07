import fs from "fs/promises";
import { GenericManager } from "./GenericManager.js";

export default class CartManager extends GenericManager {

    constructor(filePath) {
        super(filePath)
    }

    // MÉTODO PRIVADO PARA QUE NO PUEDA USARSE POR FUERA DE LA DEFINICIÓN
    // DE LA CLASE. CUANDO SE QUIERE EVITAR QUE LA INFORMACIÓN SEA ACCESIBLE
    // POR FUERA DE LA CLASE, SE LA HACE PRIVADA, EN JS, ANTEPONIENDO "#"
    // AL NOMBRE DEL MÉTODO O PROPIEDAD
    async #getCarts() {
        const carts = await fs.readFile(this.filePath, { encoding: "utf-8" });
        return JSON.parse(carts);
    }

    async createCart() {
        const carts = await this.#getCarts();
        // FUNCION AUTOEJECUTABLE PARA DETERMINAR NUMERO DE ID PROXIMO
        // SE EVITA USAR UN SIMPLE INCREMENTO DE ACUERDO AL LARGO DEL ARRAY
        // PORQUE SI SE EMPIEZAN A BORRAR REGISTROS, SE PUEDEN REPETIR LOS ID
        const id = (() => {
            if (carts.length == 0) return 1
            else return carts[carts.length - 1].id + 1;
        })();

        const newCart = {
            id,
            products: []
        }

        carts.push(newCart);
        await fs.writeFile(this.filePath, JSON.stringify(carts), { encoding: "utf-8" })
        return newCart;
    }

    async getCartById(cid) {
        const carts = await this.#getCarts();
        const requiredCart = carts.find((carts) => carts.id == cid);
        return requiredCart;
    }

    async addProductToCart(cid, pid) {
        // ANTES DE CUALQUIER LÓGICA, COMPROBAMOS SI LSO REGISTROS EXISTEN
        let requiredCart = await this.getCartById(cid);
        if (!requiredCart) return "el carrito solicitado no existe";

        const ProductManager = (await import("./ProductManager.js")).default;
        const pm = new ProductManager("products.json");
        const requiredProduct = await pm.getProductById(pid)
        if (!requiredProduct) return "el producto solicitado no existe";

        const { products } = requiredCart;

        // EN ESTA LÓGICA SIMPLE, SE PUEDE BUSCAR EL ÍNDICE DEL PRODUCTO
        // SI SE ENCUENTRA SE ACTUALIZA, SI NO, SE GUARDA NUEVO
        const productInCartIndex = products.findIndex(product => product.id == pid);
        if (productInCartIndex == -1) products.push({ id: parseInt(pid), quantity: 1 })
        else products[productInCartIndex].quantity += 1;

        const carts = await this.#getCarts();

        // PARA NO USAR UN MAPSE PUEDE HACER UN REEMPLAZO CON UN SPLICE
        // PERO LA LÓGICA EN ESE CASO ES UN POCO DIFÍCIL DE ENTENDER
        // (HABRIA QUE BUSCAR UN INDICE Y LUEGO RECONSTRUIR Y REEMPLAZAR)
        // SIEMPRE CONVIENE ENCONTRAR EL EQUILIBRIO ENTRE EFICIENCIA Y
        // LEGIBILIDAD DEL CÓDIGO
        const updatedCarts = carts.map(cart => {
            if (cart.id == cid) {
                requiredCart = {
                    ...cart,
                    products
                };
                return requiredCart;
            }
            else return cart;
        });

        await fs.writeFile(this.filePath, JSON.stringify(updatedCarts), { encoding: "utf-8" });
        return requiredCart;
    }

}