const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Crear producto
router.post('/', async (req, res) => {
  try {
    const nuevoProducto = new Product(req.body);
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Obtener todos
router.get('/', async (req, res) => {
  const productos = await Product.find();
  res.json(productos);
});

// Obtener por id
router.get('/:id', async (req, res) => {
  const producto = await Product.findById(req.params.id);
  res.json(producto);
});

// Actualizar
router.put('/:id', async (req, res) => {
  const producto = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(producto);
});

// Eliminar
router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Producto eliminado' });
});

module.exports = router;
