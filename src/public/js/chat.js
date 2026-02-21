// INSTANCIAMOS EL SOCKET
const socket = io();
// CAPTURAMOS EL ID AL CONECTARSE

// CAPTURAMOS EL EVENTO DEL SUBMIT Y DENTRO EMITIMOS UN EVENTO PARA EL
// SOCKET DEL SERVIDOR
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const {message} = e.target;

    // EMITIMOS EL EVENTO AL SERVIDOR
    socket.emit("new-message", {message : message.value, user: localStorage.getItem("user")});
    document.getElementById("chat-box").innerHTML += 
    `<div class="message self">
            <strong>Tú:</strong> ${message.value}
        </div>`
    // LIMPIAMOS EL INPUT CUANDO SE ENVIA
    message.value = "";
});

// CREAMOS LA ESCUCHA DEL EVENTO DEL MENSAJE DEL SERVIDOR PARA CAPTURAR
// LOS MENSAJES DE LOS DEMÁS USUARIOS Y RENDERIZARLOS EN TIEMPO REAL
// VAMOS A RECIBIR EL ID DEL USUARIO QUE ENVIA EL MENSAJE Y ASI SABREMOS
// COMO RENDERIZAR LOS MENSAJES CORRECTAMENTE
socket.on("send-message", ({message, user}) => {
    document.getElementById("chat-box").innerHTML += 
    `<div class="message other">
            <strong>${user}:</strong> ${message}
        </div>`
})
// ESCUCHAMOS CUANDO UN NUEVO USUARIO SE CONECTA
socket.on("new-user-connected", (socketId) => {
    Swal.fire({
        text: `Nuevo participante: ${socketId}`,
        toast: true,
        position: 'top-right',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        icon: 'info'
    });
});
