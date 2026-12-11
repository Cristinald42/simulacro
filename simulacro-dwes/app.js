/*
 * Simulacro DWES - Ejercicios de evaluación
 * Autor: cristinald42
 * Descripción: Práctica de aplicaciones web en entorno servidor
 */

// Configuración de la aplicación
const configuracion = {
    servidor: "localhost",
    puerto: 8080,
    modulo: "simulacro"
};

/**
 * Función principal de inicialización
 */
function inicializar() {
    console.log("Inicializando simulacro DWES...");
    return true;
}

module.exports = { inicializar, configuracion };