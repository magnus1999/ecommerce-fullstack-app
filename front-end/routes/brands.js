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
    const response = await axios.get('http://localhost:3000/brands', getAuthHeaders(req));
    
    const brands = response.data.data;
    res.render('brands', { brands }); 
  } catch (error) {
    console.error('Error fetching brands:', error.message);
    res.status(500).send('Failed to load brands.');
  }
});



router.post('/delete/:id', isAuthenticated, async (req, res) => {
    await axios.delete(`http://localhost:3000/brands/${req.params.id}`, getAuthHeaders(req));
    res.sendStatus(200);
});



router.post('/restore/:id', isAuthenticated, async (req, res) => {
    await axios.put(`http://localhost:3000/brands/restore/${req.params.id}`, {}, getAuthHeaders(req));
    res.sendStatus(200);
});



router.post('/add', isAuthenticated, async (req, res) => {
    const newBrand = req.body;
    await axios.post('http://localhost:3000/brands', newBrand, getAuthHeaders(req));
    res.sendStatus(200);
});

module.exports = router;