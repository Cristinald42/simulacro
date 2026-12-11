/* README del simulacro DWES */
# Simulacro de Evaluación DWES

## Descripción General
Este repositorio contiene el simulacro de evaluación para la materia de Desarrollo de Aplicaciones Web en Entorno Servidor (DWES).

## Estructura del Proyecto

### `dwes-simulacro`
Contiene el frontend de la aplicación, incluyendo:
- `index.html`: Página principal
- `style.css`: Estilos visuales
- `main.js`: Scripts de interactividad

### `simulacro-dwes`
Contiene el backend de la aplicación, incluyendo:
- `server.js`: Servidor Express con APIs REST
- `database.js`: Módulo de SQLite para persistencia
- `database.sqlite`: Base de datos (generada al ejecutar)

### `enunciado-simulacro`
Contiene la documentación y el enunciado oficial de la práctica.

## Instalación y Ejecución

### Prerrequisitos
- Node.js versión 18 o superior
- npm (incluido con Node.js)

### Pasos
1. Clonar el repositorio
2. Ejecutar `npm install` para instalar dependencias
3. Ejecutar `node simulacro-dwes/server.js` para iniciar el backend
4. Abrir `dwes-simulacro/index.html` en un navegador

## API Endpoints

### GET /
Bienvenida al simulacro

### GET /api/status
Estado del servicio

### GET /api/usuarios
Obtener todos los usuarios

### POST /api/usuarios
Crear un nuevo usuario

### GET /api/usuarios/:id
Obtener usuario por ID

### PUT /api/usuarios/:id
Actualizar usuario

### DELETE /api/usuarios/:id
Eliminar usuario

## Autor
cristinald42