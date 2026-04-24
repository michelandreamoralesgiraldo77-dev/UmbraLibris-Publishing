document.addEventListener('DOMContentLoaded', function() {

    const cardsDeLibro = document.querySelectorAll('.list-group-item');

    cardsDeLibro.forEach((item, index) => {
    
        if (index % 2 === 0) {
            item.style.backgroundColor = '#e6f7ff'; 
            item.style.border = '2px solid #007bff';
            item.style.padding = '15px'; 
        } else { 
            item.style.backgroundColor = '#fff0e6'; 
            item.style.border = '2px solid #ff7f00'; 
            item.style.padding = '15px';
        }

        const tituloCard = item.querySelector('.card-title');
        if (tituloCard) { 
            tituloCard.textContent = `¡Novedad! ${tituloCard.textContent}`; 
            tituloCard.style.color = '#800080';
        }

        const badgeElement = item.querySelector('.badge');
        if (badgeElement) {
            badgeElement.style.fontSize = '1.1em'; 
            badgeElement.style.fontWeight = 'bold'; 
        
        }
    });

    const filasTablaLanzamientos = document.querySelectorAll('.table tbody tr');
    filasTablaLanzamientos.forEach((fila, index) => {
        if (index === 0) { 
            fila.style.backgroundColor = '#d4edda'; 
            fila.style.color = '#155724'; 
            fila.querySelector('td:first-child').textContent += ' (¡Destacado!)'; 
        } else if (index === 1) { 
            fila.style.backgroundColor = '#fff3cd'; 
            fila.style.color = '#664d03'; 
            fila.querySelector('td:first-child').textContent += ' (¡Imperdible!)';
        }
    });

});