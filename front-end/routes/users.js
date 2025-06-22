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
    const showDeleted = req.query.deleted === 'true';
    const url = showDeleted 
      ? 'http://localhost:3000/users/deleted'
      : 'http://localhost:3000/users';

    const response = await axios.get(url, getAuthHeaders(req));
    const users = response.data;

    res.render('users', { users, showDeleted }); 
  } catch (error) {
    console.error("Error fetching users:", error.message);
    res.status(500).send("Failed to load users.");
  }
});



router.post('/add', isAuthenticated, async (req, res) => {
  try {
    await axios.post('http://localhost:3000/auth/register', req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error('Error adding user:', err.message);
    res.status(500).send("Failed to add user.");
  }
});



router.put('/:email', isAuthenticated, async (req, res) => {
  try {
    const response = await axios.put(
      `http://localhost:3000/users/${req.params.email}`,
      req.body,
      getAuthHeaders(req)
    );
    res.json(response.data);
  } catch (error) {
    console.error("Update failed:", error.message);
    res.status(500).json({ error: 'Update failed', details: error.message });
  }
});



router.delete('/:email', isAuthenticated, async (req, res) => {
  try {
    const response = await axios.delete(
      `http://localhost:3000/users/${req.params.email}`,
      getAuthHeaders(req)
    );
    res.json(response.data);
  } catch (error) {
    console.error("Delete failed:", error.message);
    res.status(500).json({ error: 'Delete failed', details: error.message });
  }
});

module.exports = router;