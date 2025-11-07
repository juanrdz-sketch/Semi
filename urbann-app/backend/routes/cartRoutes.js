const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Obtener carrito
router.get('/', async (req, res) => {
  const cart = await Cart.findOne().populate('items.producto');
  res.json(cart || { items: [], total: 0 });
});

// Agregar producto al carrito
router.post('/add/:productId', async (req, res) => {
  const { productId } = req.params;
  const producto = await Product.findById(productId);
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

  let cart = await Cart.findOne();
  if (!cart) cart = new Cart({ items: [], total: 0 });

  const itemExistente = cart.items.find(i => i.producto.equals(productId));
  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    cart.items.push({ producto: productId, cantidad: 1 });
  }

  cart.total += producto.precio;
  await cart.save();
  res.json(cart);
});

// Eliminar producto del carrito
router.delete('/remove/:productId', async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne().populate('items.producto');
  if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });

  const item = cart.items.find(i => i.producto._id.equals(productId));
  if (!item) return res.status(404).json({ error: 'Producto no está en el carrito' });

  cart.total -= item.producto.precio * item.cantidad;
  cart.items = cart.items.filter(i => !i.producto._id.equals(productId));

  await cart.save();
  res.json(cart);
});

module.exports = router;
