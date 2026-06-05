const Cliente = require('./models/cliente.model');




exports.buscar_servicio = async ()=>{
  try {
    const clientes = await Cliente.find();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


exports.crear_servicio = async (req, res) => {
  const data = new servicioModels(req.body);
  await data.save();
  res.json(data);
}

exports.actualizar = asyn(req, res) => {
  const data = await servicioModels.findByIdAndUpdate(
  )
}