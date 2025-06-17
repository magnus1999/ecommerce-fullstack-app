var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin } = require("../middleware/middleware");
const CartItemService = require('../services/CartItemService');
const cartItemService = new CartItemService(db);
const ProductService = require('../services/ProductService');
const productService = new ProductService(db);
const CartService = require('../services/CartService');
const cartService = new CartService(db, cartItemService, productService);
const UserService = require('../services/UserService');
const userService = new UserService(db, cartService);


/* GET users listing. */
router.get('/', isAuth, isAdmin, async (req, res) => {
	try {
		const users = await userService.getAll();
		res.json(users);
	} catch (err) {
		res.status(500).json({ error: 'Database error', details: err.message });
	}
});

router.get('/:email', isAuth, isAdmin, async (req, res) => {
  try {
    const user = await userService.getOne(req.params.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

router.put('/:email', isAuth, isAdmin, async (req, res) => {
  try {
    const user = await userService.update(req.params.email, req.body);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User updated successfully', user });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

router.delete('/:email', isAuth, isAdmin, async (req, res) => {
  try {
    const user = await userService.softDelete(req.params.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

module.exports = router;
