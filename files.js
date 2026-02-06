import { writeFile, readFile, access } from "node:fs/promises";
import { constants } from "node:fs";

const ARCHIVO = 'usuarios.json';

async function gestionarUsuarios() {
    try {
        let usuarios = [];

        // 1. Seguridad: Verificar si el archivo existe usando promesas
        try {
            await access(ARCHIVO, constants.F_OK);
            // Si existe, lo leemos
            const contenido = await readFile(ARCHIVO, 'utf-8');
            usuarios = JSON.parse(contenido);
            console.log("Archivo encontrado. Cargando usuarios existentes...");
        } catch (error) {
            // Si no existe, empezamos con un array vacío
            console.log("El archivo no existe. Se creará uno nuevo.");
        }

        // 2. Añadir, no borrar: Agregamos el nuevo escalador al array actual
        const nuevoUsuario = { nombre: "Janja Garnbret", email: "janja@climb.ing" };
        usuarios.push(nuevoUsuario);

        // 3. Persistencia: Guardar la lista completa (formateada para que sea legible)
        await writeFile(ARCHIVO, JSON.stringify(usuarios, null, 2));
        
        console.log("¡Usuario añadido con éxito!");
        console.log("Lista actualizada:", usuarios);

    } catch (err) {
        console.error("Error en la operación:", err);
    }
}

gestionarUsuarios();
