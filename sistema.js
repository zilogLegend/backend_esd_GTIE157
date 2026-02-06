const os = require('os');

console.log("--- INFORMACIÓN DEL SISTEMA ---");

// 1. Nombre del Sistema Operativo
console.log("Sistema Operativo:", os.type(), os.release());

// 2. Arquitectura de la CPU
console.log("Arquitectura CPU:", os.arch());

// 3. Memoria RAM Total (Convertida a GB)
const totalRamGB = os.totalmem() / 1024 / 1024 / 1024;
console.log("Memoria RAM Total:", totalRamGB.toFixed(2), "GB");

// 4. Memoria RAM Libre (Convertida a GB)
const freeRamGB = os.freemem() / 1024 / 1024 / 1024;
console.log("Memoria RAM Libre:", freeRamGB.toFixed(2), "GB");

// 5. Tiempo activo del sistema (Uptime en horas)
const uptimeHoras = os.uptime() / 60 / 60;
console.log("Tiempo encendido:", uptimeHoras.toFixed(2), "horas");

console.log("-------------------------------");