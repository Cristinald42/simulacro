/* main.js - Script principal para el simulacro DWES */
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar componentes cuando el DOM esté listo
    console.log('Simulacro DWES cargado');
    
    // Manejo de formularios
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Formulario enviado (simulado)');
        });
    });
    
    // Activación de enlaces de navegación
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});