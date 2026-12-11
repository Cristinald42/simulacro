/* Database model for the simulacro DWES */
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Ruta de la base de datos
const dbPath = path.join(__dirname, 'database.sqlite');

// Función para inicializar la base de datos
function inicializarDB() {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(dbPath, (err) => {
            if (err) {
                reject(err);
                return;
            }
            
            // Crear tabla de usuarios
            db.run(`
                CREATE TABLE IF NOT EXISTS usuarios (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    nombre TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(db);
                }
            });
        });
    });
}

// Función para obtener todos los usuarios
function obtenerUsuarios() {
    return new Promise((resolve, reject) => {
        db.all('SELECT id, nombre, email, creado_en FROM usuarios', [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

// Función para obtener un usuario por ID
function obtenerUsuarioPorId(id) {
    return new Promise((resolve, reject) => {
        db.get('SELECT id, nombre, email, creado_en FROM usuarios WHERE id = ?', [id], (err, row) => {
            if (err) {
                reject(err);
            } else if (!row) {
                resolve(null);
            } else {
                resolve(row);
            }
        });
    });
}

// Función para crear un usuario
function crearUsuario(nombre, email) {
    return new Promise((resolve, reject) => {
        db.run('INSERT INTO usuarios (nombre, email) VALUES (?, ?)', [nombre, email], function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ id: this.lastID, nombre, email });
            }
        });
    });
}

// Función para actualizar un usuario
function actualizarUsuario(id, nombre, email) {
    return new Promise((resolve, reject) => {
        db.run('UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?', [nombre, email, id], function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ changes: this.changes, id });
            }
        });
    });
}

// Función para eliminar un usuario
function eliminarUsuario(id) {
    return new Promise((resolve, reject) => {
        db.run('DELETE FROM usuarios WHERE id = ?', [id], function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ changes: this.changes, id });
            }
        });
    });
}

module.exports = { inicializarDB, obtenerUsuarios, obtenerUsuarioPorId, crearUsuario, actualizarUsuario, eliminarUsuario };