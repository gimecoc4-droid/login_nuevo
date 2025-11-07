document.addEventListener('DOMContentLoaded', () => {
    const enlaces = document.querySelectorAll('.enlace-seccion');
    const seccionesAnimal = document.querySelectorAll('.seccion-animal');
    function mostrarSeccion(idSeccion) {
        // Ocultar todas las secciones de animales
        seccionesAnimal.forEach(seccion => {
            seccion.style.display = 'none';
        });
        // Mostrar la sección correspondiente al ID
        const seccionAMostrar = document.getElementById(idSeccion);
        if (seccionAMostrar) {
            seccionAMostrar.style.display = 'block';
        }
    }
    function actualizarClaseActiva(enlaceActivo) {
        // Remover la clase 'active' de todos los enlaces
        enlaces.forEach(enlace => {
            enlace.classList.remove('active');
        });

        // Agregar la clase 'active' al enlace clicado
        enlaceActivo.classList.add('active');
    }  
    // 1. Mostrar la sección de "perros" y marcarla como activa por defecto al cargar la página
    mostrarSeccion('perros');
    document.querySelector('.nav-links-guia a[data-seccion="perros"]').classList.add('active');
    // 2. Asignar el evento click a cada enlace de navegación
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            e.preventDefault(); // Previene el comportamiento por defecto del enlace (saltar al #hash)
            const idSeccion = enlace.getAttribute('data-seccion');
            // Llama a la función para mostrar el contenido
            mostrarSeccion(idSeccion);
            // Llama a la función para actualizar el estilo de la pestaña
            actualizarClaseActiva(enlace);
        });
    });
});