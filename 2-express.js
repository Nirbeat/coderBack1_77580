// CREAR UN SERVIDOR CON LA LIBRERÍA EXPRESS
const express = require("express");

const app = express();

app.listen(8080, ()=> {
    console.log("hola mundo desde express");
});