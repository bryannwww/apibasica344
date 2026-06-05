const express = require('express');
const { MongoClient } = require('mongodb'); 
const clienteController = require('./controllers/servicio.controllers'); 

const app = express();
const port = 3000;
const dbName = 'peluqueria_433';


app.get('/servicios', clienteController.buscar_servicio)

app.listen(port, () => {
  console.log(`Servidor escuchando;  http://localhost:${port}`);
});




