const express = require('express');
const router = express.Router();
const jsend = require('jsend');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const jsonParser = bodyParser.json();
const db = require('../models');
const UserService = require('../services/UserService');
const userService = new UserService(db);

router.post("/signup", jsonParser, async (req, res) => {
  const {
    firstname,
    lastname,
    username,
    email,
    password,
    address,
    phone
  } = req.body;

  // Validate required fields
  if (!firstname || !lastname || !username || !email || !password || !address || !phone) {
    return res.status(400).jsend.fail({ result: 'All fields are required.' });
  }

  try {
    // Check for existing username or email
    const existingUser = await userService.getByUsernameOrEmail(username, email);
    if (existingUser) {
      return res.status(400).jsend.fail({ result: 'Username or email already in use.' });
    }

    // Generate salt and hash password
    const salt = crypto.randomBytes(16);
    crypto.pbkdf2(password, salt, 310000, 32, 'sha256', async (err, hashedPassword) => {
      if (err) return res.jsend.error({ message: 'Password hashing failed.' });

      // Create the user with default role "User" and membership "Bronze"
      const newUser = await userService.create({
        firstname,
        lastname,
        username,
        email,
        password: hashedPassword,
        salt,
        address,
        phone,
        role: 'User',
        membershipName: 'Bronze' // handled in service
      });

      return res.status(201).jsend.success({ result: 'Account created successfully.' });
    });
  } catch (error) {
    console.error(error);
    return res.status(500).jsend.error({ message: 'Signup failed due to server error.' });
  }
});