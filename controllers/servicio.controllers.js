
const Servicio = require('../models/servicio.model'); 

exports.buscar_servicio = async (req, res) => {
  try {

    const servicios = await Servicio.find();
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.crear_servicio = async (req, res) => {
  try {
    
    const data = new Servicio(req.body);
   
    await data.save();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.actualizar_servicio = async (req, res) => {
  try {
    const id = req.params.id; 
    const servicioActualizado = await Servicio.findByIdAndUpdate(id, req.body, { new: true }); 
    res.json(servicioActualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.eliminar_servicio = async (req, res) => {
  try {
    const id = req.params.id; 
    await Servicio.findByIdAndDelete(id);
    res.json({ mensaje: "Servicio eliminado con éxito de la peluquería" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};