/* Servidor Express para el simulacro DWES */
const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.send('¡Bienvenido al simulacro DWES API!');
});

// API de estado
app.get('/api/status', (req, res) => {
    res.json({
        status: 'ok',
        servicio: 'simulacro DWES',
        timestamp: new Date().toISOString()
    });
});

// API de usuarios (mock)
let usuarios = [
    { id: 1, nombre: 'Juan', email: 'juan@ejemplo.com' },
    { id: 2, nombre: 'María', email: 'maria@ejemplo.com' }
];

// GET - Obtener todos los usuarios
app.get('/api/usuarios', (req, res) => {
    res.json(usuarios);
});

// POST - Crear nuevo usuario
app.post('/api/usuarios', (req, res) => {
    const { nombre, email } = req.body;
    if (!nombre || !email) {
        return res.status(400).json({ error: 'Nombre y email son obligatorios' });
    }
    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        email
    };
    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

// GET - Obtener usuario por ID
app.get('/api/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(usuario);
});

// PUT - Actualizar usuario
app.put('/api/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const { nombre, email } = req.body;
    if (nombre) usuario.nombre = nombre;
    if (email) usuario.email = email;
    res.json(usuario);
});

// DELETE - Eliminar usuario
app.delete('/api/usuarios/:id', (req, res) => {
    const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const usuarioEliminado = usuarios.splice(index, 1)[0];
    res.json(usuarioEliminado);
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor simulacro DWES escuchando en http://localhost:${port}`);
});

module.exports = app;