const express = require('express');
const router = express.Router();
const db = require("../models");
var { isAuth } = require("../middleware/middleware");
const OrderService = require("../services/OrderService");
const orderService = new OrderService(db);
const ProductService = require("../services/ProductService");
const productService = new ProductService(db);
const CartItemService = require("../services/CartItemService");
const cartItemService = new CartItemService(db, productService);
const CartService = require("../services/CartService");
const cartService = new CartService(db, cartItemService, productService);

router.post('/add', isAuth, async (req, res) => {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || !quantity) {
    return res.status(400).json({ status: 'fail', message: 'User ID, Product ID, and Quantity are required.' });
  }

  try {
    const cartItem = await cartService.addItem(userId, productId, quantity, cartItemService);
    res.status(201).json({ status: 'success', data: cartItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'An error occurred while adding the item to the cart.' });
  }
});


router.get('/total/:userId', isAuth, async (req, res) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ status: 'fail', message: 'User ID is required.' });
  }

  try {
    const total = await cartService.calculateTotalWithDiscount(userId);
    res.status(200).json({ status: 'success', data: total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'An error occurred while calculating the total.' });
  }
});


router.get('/items/:userId', isAuth, async (req, res) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ status: 'fail', message: 'User ID is required.' });
  }

  try {
    const cart = await cartService.getOne(userId);
    const cartItems = await db.CartItem.findAll({
      where: { CartId: cart.id },
      include: [{ model: db.Product, as: 'product' }]
    });

    res.status(200).json({ status: 'success', data: cartItems });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'An error occurred while retrieving the cart items.' });
  }
});


router.delete('/remove', isAuth, async (req, res) => {
  const { cartId, productId } = req.body;

  if (!cartId || !productId) {
    return res.status(400).json({ status: 'fail', message: 'Cart ID and Product ID are required.' });
  }

  try {
    const cartItem = await cartItemService.getOne(cartId, productId);
    if (!cartItem) {
      return res.status(404).json({ status: 'fail', message: 'Cart item not found.' });
    }

    if( cartItem.Quantity > 1) {
      const updatedCartItem = await cartItemService.updateQuantity(cartItem.id, cartItem.Quantity - 1);
      return res.status(200).json({ status: 'success', data: updatedCartItem });
    } else {
        await cartItem.destroy();
        res.status(200).json({ status: 'success', message: 'Cart item removed successfully.' });
    }
    } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'An error occurred while removing the cart item.' });
  }
});


router.post('/checkout/now', isAuth, async (req, res) => {
  const { userId } = req.body;

  try {
    const result = await orderService.checkoutCart(userId);
    res.status(200).json({ status: 'success', data: result });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
});


router.delete('/clear/:userId', async (req, res) => {
  const cart = await cartService.getOne(req.params.userId);
  await db.CartItem.destroy({ where: { CartId: cart.id } });
  res.json({ status: 'success', message: 'Cart cleared.' });
});

module.exports = router;