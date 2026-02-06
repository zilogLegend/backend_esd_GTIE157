import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = 3000;

const server = createServer(async (req, res) => {
  // Extraemos la ruta (URL) que pide el usuario
  const url = req.url;

  if (url === "/") {
    // --- RUTA DE INICIO ---
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("¡Bienvenido a mi servidor de Node.js nativo! 🚀");

  } else if (url === "/users") {
    // --- RUTA DE USUARIOS ---
    try {
      // Leemos el archivo que creamos en el ejercicio anterior
      const data = await readFile("usuarios.json", "utf-8");
      
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(data); // Enviamos el JSON directamente
    } catch (error) {
      res.statusCode = 500;
      res.end("Error al leer la base de datos de usuarios.");
    }

  } else {
    // --- MANEJO DE ERROR (404) ---
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("404 - Ruta no encontrada. Intenta con / o /users");
  }
});

server.listen(PORT, () => {
  console.log(`✅ Servidor funcionando en http://localhost:${PORT}/`);
  console.log(`Prueba estas rutas:`);
  console.log(`- http://localhost:${PORT}/`);
  console.log(`- http://localhost:${PORT}/users`);
});