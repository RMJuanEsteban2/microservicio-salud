const net = require('net');

const PORT = 4000;
const HOST = '127.0.0.1';

const pacientes = {
    "1001": { nombre: "Maria Lopez", edad: 30, diagnostico: "Hipertension" },
    "1002": { nombre: "Juan Perez", edad: 45, diagnostico: "Diabetes" }
};

const server = net.createServer((socket) => {
    console.log("Hospital conectado");

    socket.on('data', (data) => {
        const id = data.toString().trim();
        console.log("ID recibido:", id);

        if (pacientes[id]) {
            socket.write(JSON.stringify(pacientes[id]));
        } else {
            socket.write("Paciente no encontrado");
        }
    });

    socket.on('end', () => {
        console.log("Hospital desconectado");
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Servidor activo en ${HOST}:${PORT}`);
});