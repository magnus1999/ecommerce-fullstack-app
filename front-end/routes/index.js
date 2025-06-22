const express = require('express');
const router = express.Router();
const axios = require('axios');
const isAuthenticated = require('../middleware/auth');

const getAuthHeaders = (req) => ({
  headers: {
    Authorization: `Bearer ${req.session.token}`
  }
});


router.get('/', isAuthenticated, async (req, res) => {
  const [orders, products, users, memberships] = await Promise.all([
    axios.get('http://localhost:3000/orders', getAuthHeaders(req)),
    axios.get('http://localhost:3000/products', getAuthHeaders(req)),
    axios.get('http://localhost:3000/users', getAuthHeaders(req)),
    axios.get('http://localhost:3000/memberships', getAuthHeaders(req))
  ]);

  res.render('index', {
    orders: orders.data.data.slice(0, 5),
    products: products.data.data.productList.slice(0, 5),
    users: users.data.slice(0, 5),
    memberships: memberships.data.data
  });
});

module.exports = router;