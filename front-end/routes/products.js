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
  try {
    const productRes = await axios.get('http://localhost:3000/products/admin', getAuthHeaders(req));
    const brandRes = await axios.get('http://localhost:3000/brands', getAuthHeaders(req));
    const categoryRes = await axios.get('http://localhost:3000/categories', getAuthHeaders(req));

    const products = productRes.data.data.productList;
    const brands = brandRes.data.data;
    const categories = categoryRes.data.data;

    res.render('products', { products, brands, categories });
  } catch (error) {
    console.error("Error fetching data:", error.message);
    res.status(500).send("Failed to load data.");
  }
});



router.post('/search', async (req, res) => {
  try {
    const response = await axios.post('http://localhost:3000/search', req.body);
    res.json(response.data); 
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Search failed (proxy).' });
  }
});



router.post('/update/:id', isAuthenticated, async (req, res) => {
    try {
        const updates = req.body;
        await axios.put(`http://localhost:3000/products/${req.params.id}`, updates, getAuthHeaders(req));
        res.sendStatus(200);
    } catch (error) {
        console.error("Error updating product:", error.message);
        res.status(500).send("Failed to update product.");
    }
});



router.post('/delete/:id', isAuthenticated, async (req, res) => {
    try {
        await axios.delete(`http://localhost:3000/products/${req.params.id}`, getAuthHeaders(req));
        res.sendStatus(200);
    } catch (error) {
        console.error("Error deleting product:", error.message);
        res.status(500).send("Failed to delete product.");
    }
});



router.post('/restore/:id', isAuthenticated, async (req, res) => {
    try {
        await axios.put(`http://localhost:3000/products/restore/${req.params.id}`, {}, getAuthHeaders(req));
        res.sendStatus(200);
    } catch (error) {
        console.error("Error restoring product:", error.message);
        res.status(500).send("Failed to restore product.");
    }
});



router.post('/add', isAuthenticated, async (req, res) => {
    try {
        const newProduct = req.body;
        await axios.post('http://localhost:3000/products/add', newProduct, getAuthHeaders(req));
        res.sendStatus(200);
    } catch (error) {
        console.error("Error adding product:", error.message);
        res.status(500).send("Failed to add product.");
    }
});

module.exports = router;