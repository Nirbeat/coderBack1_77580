import express from "express";
import {__dirname} from "./utils.js";
import handlebars from "express-handlebars";
import productsRouter from "./routers/products.routes.js";
import cartsRouter from "./routers/carts.routes.js";
import viewsRouter from "./routers/views.routes.js";
import { Server } from "socket.io";

const app = express();

app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.use("/", viewsRouter);

// MIDDLEWARE PARA LEER JSON
// LUEGO VEMOS BIEN SU UBICACIÓN
app.use(express.json());

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

const httpServer =  app.listen(3000, ()=> {
    console.log("server escuchando en 3000");
});

export const socketServer = new Server(httpServer);

socketServer.on("new-product", product=>{
    console.log(product)
})