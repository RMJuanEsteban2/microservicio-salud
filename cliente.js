const net = require('net');

const PORT = 4000;
const HOST = '127.0.0.1';

const client = net.createConnection(PORT, HOST, () => {
    console.log("Conectado al servidor");
    client.write("1001");
});

client.on('data', (data) => {
    console.log("Respuesta:");
    console.log(data.toString());
    client.end();
});

client.on('error', (err) => {
    console.log("Error:", err.message);
});