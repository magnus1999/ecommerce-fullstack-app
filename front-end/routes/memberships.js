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
    const response = await axios.get('http://localhost:3000/memberships', getAuthHeaders(req));
    
    const memberships = response.data.data;
    res.render('memberships', { memberships }); 
  } catch (error) {
    console.error('Error fetching membership:', error.message);
    res.status(500).send('Failed to load membership.');
  }
});

module.exports = router;