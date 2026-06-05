const { MongoClient } = require('mongodb');


const url = 'mongodb://localhost:27017';
const dbName = 'peluqueria_433'; 
const client = new MongoClient(url);

async function conectarDB(clienteController) {
  try {
    await client.connect();
    console.log(` Conectado con éxito a la base de datos: ${dbName}`);
    
  
    if (clienteController && clienteController.init) {
        clienteController.init(client, dbName);
    }
  } catch (err) {
    console.error(" Error al conectar con Mongo local:", err.message);
  }
}


module.exports = { conectarDB };