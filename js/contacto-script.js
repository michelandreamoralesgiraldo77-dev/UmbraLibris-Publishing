document.addEventListener('DOMContentLoaded', function() {

    const botonEnviar = document.getElementById('btnEnviarMensaje');

    if (botonEnviar) {
        
        botonEnviar.addEventListener('click', validar);
    } else {
        console.error("Error: El botón con ID 'btnEnviarMensaje' no fue encontrado en contacto.html.");
    }
});

function validar() {
    const campoNombre = document.getElementById('nombre');

    const nombreUsuario = campoNombre.value;

    if (nombreUsuario.trim() === '') { 
        alert('¡Ups! Parece que olvidaste escribir tu nombre. Es un campo obligatorio.');
    } else {
        
        alert(`¡Hola, ${nombreUsuario}! Gracias por contactarnos. Responderemos a tu mensaje pronto.`);
    }

}