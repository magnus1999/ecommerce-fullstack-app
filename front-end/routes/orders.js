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
    const response = await axios.get('http://localhost:3000/orders', getAuthHeaders(req));
    
    console.log("RECEIVED ORDERS:", response.data);

    res.render('orders', { orders: response.data.data });
});



router.post('/update/:id', isAuthenticated, async (req, res) => {
    const statusId = req.body;
    await axios.put(`http://localhost:3000/orders/${req.params.id}`, statusId, getAuthHeaders(req));
    res.sendStatus(200);
});

module.exports = router;