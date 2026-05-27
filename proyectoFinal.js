/* ==========================================================================
   1. VARIABLES GLOBALES Y SELECCIÓN DE ELEMENTOS DEL DOM
   ========================================================================== */
const ventana = document.getElementById('miVentana');
const botonCerrar = document.getElementById('cerrarBtn');
const botonesMenu = document.querySelectorAll('.btn-menu');
const modalTitulo = document.getElementById('modalTitulo');
const modalTexto = document.getElementById('modalTexto');
const fotosGaleria = document.querySelectorAll('.galeria-foto');
const formulario = document.getElementById('contactoForm');
const campoTelefono = document.getElementById('phone');

/* Función para restaurar estilos del menú (evita que la galería contamine el estilo) */
function resetearEstilosModal() {
    const contenidoModal = document.querySelector('.contenido-modal');
    // Eliminamos la clase de galería para que recupere el estilo CSS normal
    contenidoModal.classList.remove('modo-galeria'); 
    botonCerrar.style.display = "block";
}

/* ==========================================================================
   2. BASE DE DATOS INTERNA DEL MENÚ
   ========================================================================== */
const informacionMenu = {
    'menu-bebidas': {
        titulo: 'Nuestras Bebidas Cósmicas',
        esLista: true,
        texto: `
            <ol class="lista-bebidas">
                <li>
                    <img src="./img/cafe-latte.png" alt="Café Cósmico" class="bebida-foto">
                    <div class="bebida-info">
                        <h3>Café Cósmico</h3>
                        <p>Café latte cremoso con vainilla y un toque de canela y estrellas.</p>
                    </div>
                    <span class="bebida-precio">$4.50</span>
                </li>
                <li>
                    <img src="./img/cafe-andromeda.png" alt="Capuchino Andrómeda" class="bebida-foto">
                    <div class="bebida-info">
                        <h3>Capuchino Andrómeda</h3>
                        <p>Capuccino clásico con cacao especiado y un toque brillante.</p>
                    </div>
                    <span class="bebida-precio">$4.80</span>
                </li>
                <li>
                    <img src="./img/te.png" alt="Té Mágico" class="bebida-foto">
                    <div class="bebida-info">
                        <h3>Té Mágico</h3>
                        <p>Infusión de frutos rojos mágicos con destellos de color violeta.</p>
                    </div>
                    <span class="bebida-precio">$3.90</span>
                </li>
                <li>
                    <img src="./img/chocolate.png" alt="Chocolate Meteorito" class="bebida-foto">
                    <div class="bebida-info">
                        <h3>Chocolate Meteorito</h3>
                        <p>Chocolate oscuro espeso con trozos de malvavisco tostados al fuego.</p>
                    </div>
                    <span class="bebida-precio">$5.00</span>
                </li>
            </ol>
        `
    },
    'menu-pasteles': {
        titulo: 'Pasteles de otra Galaxia',
        esLista: true,
        texto: `
            <ol class="lista-pasteles">
                <li>
                    <img src="./img/pastel-constelacion.png" alt="Constelacion De Mocha" class="pastel-foto">
                    <div class="pastel-info">
                        <h3>Constelación De Mocha</h3>
                        <p>Un viaje sensorial con esferas de chocolate negro, cristales de azúcar con sabor a café de Madagascar, sobre una base de mousse de moca.</p>
                    </div>
                    <span class="pastel-precio">$9.50</span>
                </li>
                <li>
                    <img src="./img/pastel-fresa.png" alt="Tarta Galáctica de Fresa" class="pastel-foto">
                    <div class="pastel-info">
                        <h3>Tarta Galáctica de Fresa</h3>
                        <p>Una tarta de masa crujiente y crema suave, coronada por una espiral de fresas con glaseado cósmico, esferas planetarias y constelaciones doradas comestibles.</p>
                    </div>
                    <span class="pastel-precio">$5.90</span>
                </li>
                <li>
                    <img src="./img/pastel-cubo.png" alt="Cubo Interestelar de Mousse" class="pastel-foto">
                    <div class="pastel-info">
                        <h3>Cubo Interestelar de Mousse</h3>
                        <p>Suave mousse con glaseado de espejo espacial, asentado sobre tierra de chocolate y decorado con estrellas doradas, esferas de gelatina y una estela de azúcar transparente.</p>
                    </div>
                    <span class="pastel-precio">$8.30</span>
                </li>
            </ol>
        `
    },
    'menu-snacks': {
        titulo: 'Snacks Espaciales',
        esLista: true,
        texto: `
            <ol class="lista-snacks">
                <li>
                    <img src="./img/snack-galleta.png" alt="Estela Espiral" class="snack-foto">
                    <div class="snack-info">
                        <h3>Estela Espiral</h3>
                        <p>Bocado de chocolate cósmico con notas de menta y estrellas doradas crujientes sobre base de cacao.</p>
                    </div>
                    <span class="snack-precio">$3.20</span>
                </li>
                <li>
                    <img src="./img/snack-orbitas.png" alt="Orbitas Moleculares" class="snack-foto">
                    <div class="snack-info">
                        <h3>Orbitas Moleculares</h3>
                        <p>Una experiencia de texturas con sabores a café espresso frío, té matcha, cold brew con vainilla, y néctares de maracuyá y frutos rojos. Servidas con cristales crujientes de caramelo salado.</p>
                    </div>
                    <span class="snack-precio">$6.90</span>
                </li>
                <li>
                    <img src="./img/snack-helado.png" alt="Cubo Interestelar de Mousse" class="snack-foto">
                    <div class="snack-info">
                        <h3>Helado</h3>
                        <p>Una suave bola de crema en cono de waffle con cobertura azul noche, estrellas doradas y un pequeño planeta comestible. Coronado con frutas exóticas: fruta estrella, pitahaya, arándanos y granada fresca.</p>
                    </div>
                    <span class="snack-precio">$4.40</span>
                </li>
            </ol>
        `
    },
    'menu-completo': {
        titulo: 'Menú Completo Nebula 42',
        esLista: false,
        texto: '<a href="./img/menuNebula42.pdf" target="_blank">Descargar Menú Completo en PDF</a>'
    }
};

/* ==========================================================================
   3. INTERACCIONES CON LA VENTANA MODAL (MENÚ Y GALERÍA)
   ========================================================================== */

// Evento de clic para los botones del menú gastronómico
botonesMenu.forEach(boton => {
    boton.addEventListener('click', () => {
        resetearEstilosModal(); // Limpiar estilos de galería previa
        const idBoton = boton.id;
        
        modalTitulo.textContent = informacionMenu[idBoton].titulo;
        
        if (informacionMenu[idBoton].esLista) {
            modalTexto.innerHTML = informacionMenu[idBoton].texto;
        } else {
            modalTexto.innerHTML = `<p>${informacionMenu[idBoton].texto}</p>`;
        }

        ventana.style.display = 'block';
    });
});

// Evento de clic para las imágenes de la galería
fotosGaleria.forEach(foto => {
    foto.addEventListener('click', () => {
        const contenidoModal = document.querySelector('.contenido-modal');
        contenidoModal.classList.add('modo-galeria');
        // 1. Oculta la X original y título
        modalTitulo.textContent = ""; 
        botonCerrar.style.display = "none"; 
        
        // 2. La caja de la modal se vuelve transparente
        contenidoModal.style.backgroundColor = "transparent";
        contenidoModal.style.boxShadow = "none";
        contenidoModal.style.padding = "0";
        
        // 3. Estructura para galería
        modalTexto.innerHTML = `
            <div style="position: relative; max-width: 100%; margin: 0 auto; display: table;">
                <span id="cerrarGaleriaBtn" style="position: absolute; top: 25px; right: 15px; font-size: 35px; color: #ffffff; cursor: pointer; line-height: 1; text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.9); z-index: 99; user-select: none; background-color: rgba(0, 0, 0, 0.4); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%;">×</span>
                <img src="${foto.src}" alt="${foto.alt}" class="modal-foto-expandida" style="display: block; width: 100%; height: auto; max-height: 75vh; object-fit: contain;">
            </div>
        `;
        
        ventana.style.display = 'block';

        document.getElementById('cerrarGaleriaBtn').addEventListener('click', () => {
            ventana.style.display = 'none';
            resetearEstilosModal(); // Restaurar para el menú
        });
    });
});

// Cerrar con botón X original
botonCerrar.addEventListener('click', () => {
    ventana.style.display = 'none';
    resetearEstilosModal();
});

// Se cierra la ventana si se hace clic fuera del contenido activo
window.addEventListener('click', (evento) => {
    if (evento.target === ventana) {
        ventana.style.display = 'none';
        resetearEstilosModal();
    }
});

/*==================================================================
   4. FORMULARIO DE CONTACTO
   =============================================================== */
campoTelefono.addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
});

formulario.addEventListener('submit', function(evento) {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = campoTelefono.value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const estructuraEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nombre === "" || email === "" || telefono === "" || mensaje === "") {
        evento.preventDefault(); 
        alert("Por favor, rellena todos los campos.");
        return; 
    }

    if (!estructuraEmail.test(email)) {
        evento.preventDefault(); 
        alert("Por favor, introduce un correo electrónico válido.");
        return; 
    }

    alert("¡Formulario validado con éxito!");
});