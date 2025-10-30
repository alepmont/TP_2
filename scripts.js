// scripts.js

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const contrastButton = document.getElementById('toggle-contrast');
    const daltonismButton = document.getElementById('toggle-daltonism');

    // Función para alternar el alto contraste
    contrastButton.addEventListener('click', () => {
        // Si el modo daltónico está activo, lo desactiva primero
        if (body.classList.contains('daltonism-mode')) {
            body.classList.remove('daltonism-mode');
        }
        // Alterna la clase 'high-contrast-mode'
        body.classList.toggle('high-contrast-mode');
    });

    // Función para alternar el modo apto para daltónicos
    daltonismButton.addEventListener('click', () => {
        // Si el modo de alto contraste está activo, lo desactiva primero
        if (body.classList.contains('high-contrast-mode')) {
            body.classList.remove('high-contrast-mode');
        }
        // Alterna la clase 'daltonism-mode'
        body.classList.toggle('daltonism-mode');
    });
});