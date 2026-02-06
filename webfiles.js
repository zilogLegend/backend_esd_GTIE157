import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const PORT = 3000;

const server = createServer(async (req, res) => {
    // 1. Lógica del Logger (Registro de actividad)
    // Obtenemos la fecha actual y la ruta visitada
    const fecha = new Date().toISOString().replace('T', ' ').split('.')[0]; 
    const logRegistro = `[${fecha}] Ruta: ${req.url} | Método: ${req.method}\n`;
    
    try {
        // Guardamos el log sin borrar lo anterior (appendFile)
        await appendFile('access.log', logRegistro);
        console.log(`📝 Registro guardado: ${req.url}`);
    } catch (err) {
        console.error("❌ Error al escribir el log:", err);
    }

    // 2. Lógica de rutas y métodos
    // Solo permitimos GET en la ruta /users
    if (req.method === 'GET' && req.url === '/users') {
        try {
            // Leemos el JSON de forma asíncrona (No bloqueante)
            const data = await readFile('usuarios.json', 'utf-8');
            
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(data);
        } catch (error) {
            // Error si el archivo usuarios.json no existe o no se puede leer
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "No se pudo leer la base de datos de usuarios" }));
        }

    } else if (req.method === 'POST') {
        // Desafío: Si el usuario intenta enviar datos (POST)
        res.statusCode = 405; // Method Not Allowed
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("Todavía no aceptamos datos, solo lectura.");

    } else if (req.url === '/') {
        // Ruta de inicio opcional para probar
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("¡Servidor Funcionando! Ve a /users para ver los datos.");

    } else {
        // Manejo de Error 404 (Ruta no encontrada)
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("404 - Ruta no encontrada.");
    }
});

// Iniciamos el servidor
server.listen(PORT, () => {
    console.log(`🚀 Servidor Pro ejecutándose en http://localhost:${PORT}/`);
    console.log(`📂 Los accesos se registrarán en 'access.log'`);
});
