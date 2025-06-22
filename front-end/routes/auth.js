const express = require('express');
const router = express.Router();
const axios = require('axios');


router.get('/', (req, res) => {
  res.render('login', { error: null });
});



router.post('/login', async (req, res) => {
  const { identifier, password } = req.body;

  try {
    const response = await axios.post('http://localhost:3000/auth/login', {
      identifier,
      password
    });


    const { token, id, username, email, role } = response.data.data;

    req.session.token = token;
    req.session.user = { id, username, email, role };


    req.session.save(err => {
      if (err) {
        console.error('Session save failed:', err);
        return res.render('login', { error: 'Failed to save session. Please try again.' });
      }
      res.redirect('/');
    });

  } catch (error) {
    console.error('Login error:', error?.response?.data || error.message);
    const errorMessage = error?.response?.data?.data?.result || 'Invalid credentials';
    res.render('login', { error: errorMessage });
  }
});

module.exports = router;