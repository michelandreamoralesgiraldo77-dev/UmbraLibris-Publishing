document.addEventListener('DOMContentLoaded', function() {

    const elementoDireccion = document.getElementById('infoContacto');

    if (elementoDireccion) {
      
        elementoDireccion.style.color = '#FFD700';

        elementoDireccion.innerText += '\n¡Visítanos pronto en nuestra sede central!';

    } else {
        console.log('Error: El elemento <address> con ID "infoContacto" no fue encontrado en index.html.');
    }

});