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
    const response = await axios.get('http://localhost:3000/categories', getAuthHeaders(req));
    
    const categories = response.data.data;
    res.render('categories', { categories }); 
  } catch (error) {
    console.error('Error fetching category:', error.message);
    res.status(500).send('Failed to load category.');
  }
});



router.post('/delete/:id', isAuthenticated, async (req, res) => {
    await axios.delete(`http://localhost:3000/categories/${req.params.id}`, getAuthHeaders(req));
    res.sendStatus(200);
});



router.post('/restore/:id', isAuthenticated, async (req, res) => {
    await axios.put(`http://localhost:3000/categories/restore/${req.params.id}`, {}, getAuthHeaders(req));
    res.sendStatus(200);
});



router.post('/add', isAuthenticated, async (req, res) => {
    const newCategory = req.body;
    await axios.post('http://localhost:3000/categories', newCategory, getAuthHeaders(req));
    res.sendStatus(200);
});

module.exports = router;