import express from "express";
import {__dirname} from "./utils.js";
import handlebars from "express-handlebars";
import productsRouter from "./routers/products.routes.js";
import cartsRouter from "./routers/carts.routes.js";
import viewsRouter from "./routers/views.routes.js";

const app = express();

// SETS Y ENGINE PARA VISTAS
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

// ROUTER PARA LAS VISTAS
app.use("/", viewsRouter);

// MIDDLEWARE PARA LEER JSON
// LUEGO VEMOS BIEN SU UBICACIÓN
app.use(express.json());

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// INICIALIZACION DE SERVER
app.listen(3000, ()=> {
    console.log("server escuchando en 3000");
});