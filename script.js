function nextPage(pageNumber) {
    // Ocultar todas las páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Mostrar la página solicitada
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // MAGIA ACÁ: Si la página que se abre es la 3, arranca la cascada sola
    if (pageNumber === 3) {
        iniciarCascada();
    }
}

// Lógica de la cascada de corazones (ahora en su propia función)
function iniciarCascada() {
    const container = document.getElementById('cascadeContainer');
    
    // Vaciamos el contenedor por si va para atrás y vuelve a entrar
    container.innerHTML = ''; 
    
    const heartSymbols = ['❤️', '💖', '💗', '💓', '💛'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('falling-heart');
            heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'em';
            container.appendChild(heart);

            // Borrar el corazón después de la animación
            setTimeout(() => { heart.remove(); }, 5000);
        }, i * 100);
    }
}