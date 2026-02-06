import express from "express";
import fs from "fs/promises";

const app = express();

// VERBOS HTTP

// endpoint home
app.get("/", (req, res)=>{

    res.status(200).send("bienvenidos a express");
// falta ver response
// res.send("hola chicos de coder")
// res.json({key: "value"})
// res.sendFile("C:/Users/maxin/OneDrive/Escritorio/CoderHouse/back 1/77580/servidor/src/index.html")
});

// subruta de saludo
app.get("/saludo", async (req, res)=>{
    res.status(200).send("hola chicos de coder");
});

// subruta con param
app.get("/param/:parametro", async (req, res)=>{
    const parametro = req.params.parametro;
    res.status(200).send(`el parametro pasado a la ruta es ${parametro}`);
});

// subruta con query params
app.get("/query", async (req, res)=>{
    const name = req.query.name;
    res.status(200).send(`el valor name pasado a la query es ${name}`);
});

app.use(express.json());

app.post("/", async (req, res) => {
    console.log(req.body)
});

// app.put()
// app.delete()

// hacer los endpoints para todo el crud
// este devuelve todos los productos
app.get("/api/products", async (req, res) => {
    
});
// este devuelve un producto por id
app.get("/api/products/:pid",async (req, res) => {
    
});
// recibe por el body el producto a crear
app.post("/api/products",async (req, res) => {
    
});
// actualiza un producto por id
app.put("/api/products/:pid",async (req, res) => {
    
});
// elimina un producto por id
app.delete("/api/products/:pid",async (req, res) => {
    
});


app.get("/api/carts");
app.listen(3000, ()=> {
    console.log("server escuchando en puerto 3000");
});