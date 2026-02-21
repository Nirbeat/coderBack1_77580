import express from 'express';
import { engine } from 'express-handlebars';
import { __dirname } from './utils.js';
import viewsRouter from './routes/views.router.js';
// IMPORTAR SERVER DE SOCKET.IO
import { Server } from 'socket.io';

const app = express();
const PORT = 3000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', __dirname + '/views');

app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', viewsRouter);

// NECESITAMOS LA REFERENCIA AL SERVIDOR HTTP PARA QUE PUEDA INICIAR
// EL PROTOCOLO DE WEBSOCKETS

const httpServer = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// CON LA REFERENCIA, INICIAMOS EL PROTOCOLO DE WEBSOCKETS
export const socketServer = new Server(httpServer);

// HACEMOS LA ESCUCHA DEL EVENTO CONNECTION
// ¡¡¡¡OJO, NO ES UN EVENTO OBLIGATORIO!!!!!
// DENTRO DE ESE EVENTO SE PUEDE GESTIONAR EL SOCKET DE CADA USUARIO
// Y SE EFECTUARÁN TODAS LAS ESCUCHAS DE EVENTOS EMITIDAS POR CADA
// CLIENTE
// PARA UN MEJOR CONTROL DEL LADO DEL CLIENTE, SE PUEDE ENVIAR EL
// ID DEL SOCKET

socketServer.on("connection", (client)=>{
  socketServer.emit("new-user-connected", client.id)
  // console.log("se ha conectado un cliente", client.id);
  client.on("new-message", ({message, user})=>{
    client.broadcast.emit("send-message", {message, user})
  })
})




