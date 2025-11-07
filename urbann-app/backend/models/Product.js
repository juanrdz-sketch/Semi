const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  imagen: { type: String, required: true },
  categoria: { type: String },
  descripcion: { type: String },
  stock: { type: Number, default: 1 }
});

module.exports = mongoose.model('Product', productSchema);
