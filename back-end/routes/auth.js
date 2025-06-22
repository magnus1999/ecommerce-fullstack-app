var express = require('express');
var jsend = require('jsend');
var router = express.Router();
var db = require("../models");
var crypto = require('crypto');
const CartItemService = require('../services/CartItemService');
const cartItemService = new CartItemService(db);
const ProductService = require('../services/ProductService');
const productService = new ProductService(db);
const CartService = require('../services/CartService');
const cartService = new CartService(db, cartItemService, productService);
const UserService = require('../services/UserService');
const userService = new UserService(db, cartService);
var bodyParser = require('body-parser')
var jsonParser = bodyParser.json()
var jwt = require('jsonwebtoken')
const validator = require('validator');

router.use(jsend.middleware);



function validateUserRegistration(body) {
    console.log('Validating body:', body);
  if (!body.firstname || !body.lastname) return 'First name and last name are required';
  if (!body.username) return 'Username is required';
  if (!body.email || !validator.isEmail(body.email)) return 'Valid email is required';
  if (!body.password) return 'Password is required';
  if (!body.address) return 'Address is required';
  if (!body.phone || !validator.isMobilePhone(body.phone, 'any')) return 'Valid phone number is required';
  return null;
}

router.post('/register', async (req, res, next) => {

/* 
#swagger.tags = ['Auth']
#swagger.description = 'Register a new user.'
#swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: {
      firstname: 'John',
      lastname: 'Doe',
      username: 'johndoe',
      email: 'john@example.com',
      password: 'P@ssword123',
      address: '123 Main St',
      phone: '12345678'
    }
}
#swagger.responses[200] = { 
  description: 'User registered successfully', 
  schema: { status: "success", data: { result: "Account created successfully" } } 
}
#swagger.responses[400] = { 
  description: 'Validation failed', 
  schema: { status: "fail", data: { message: "Missing field" } }
}
*/

  const error = validateUserRegistration(req.body);
  if (error) return res.status(400).jsend.fail({ message: error });

  const { firstname, lastname, username, email, password, address, phone } = req.body;

  try {
    if (await userService.getOneByEmail(email))
      return res.jsend.fail({ email: 'Email already in use' });

    if (await userService.getOneByUsername(username))
      return res.jsend.fail({ username: 'Username already in use' });

    const salt = crypto.randomBytes(16);
    crypto.pbkdf2(password, salt, 310000, 32, 'sha256', async (err, hashedPassword) => {
      if (err) return next(err);

      await userService.create(firstname, lastname, username, email, hashedPassword, salt, address, phone);

      res.jsend.success({ result: 'Account created successfully' });
    });
  } catch (err) {
    console.error(err);
    res.status(500).jsend.error({ message: 'Registration failed' });
  }
});

router.post('/login', jsonParser, async (req, res, next) => {

/* #swagger.tags = ['Auth']
  #swagger.description = 'Login using username or email.'
  #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: {
      identifier: 'john@example.com',
      password: 'P@ssword123'
    }
  }
  #swagger.responses[200] = {
    description: 'Login successful',
    schema: {
      status: 'success',
      data: {
        result: 'You are logged in',
        id: 1,
        username: 'johndoe',
        email: 'john@example.com',
        role: 'User',
        token: 'jwt.token.string'
      }
    }
  }
  #swagger.responses[400] = {
    description: 'Missing credentials',
    schema: {
      status: 'fail',
      data: { message: 'Email or username and password are required.' }
    }
  }
  */

  const { identifier, password } = req.body;

  if (!password || !identifier) {
    return res.jsend.fail({ message: "Email or username and password are required." });
  }
  
  const where = validator.isEmail(identifier) 
  ? { Email: identifier }
  : { Username: identifier };

    const user = await userService.getOneLogin(where);

  if (!user) {
    return res.jsend.fail({ result: "Incorrect credentials" });
  }

  crypto.pbkdf2(password, user.Salt, 310000, 32, 'sha256', (err, hashedPassword) => {
    if (err) return next(err);

    if (!crypto.timingSafeEqual(user.EncryptedPassword, hashedPassword)) {
      return res.jsend.fail({ result: "Incorrect credentials" });
    }
   const token = jwt.sign(
  { id: user.id, email: user.Email, role: user.role?.Role || 'User' },
  process.env.TOKEN_SECRET,
  { expiresIn: "1h" }
);

    res.jsend.success({ result: "You are logged in", "id": user.id, username: user.Username, email: user.Email, role: user.role?.Role, token });
  });
});



// I orginally made the endpoint below for login, but switching computers it 
// didn't work anymore, I tried a lot of things to fix it, 
// but couldn't for the life of me make it work again. 
// So I resorted to use AI, ChatGPT, to help me, which is how I got the code above. 
// It didn't work either, because guess what. There was no problems with the code. 
// I just had postman set to send text instead of JSON... 
// I spent two hours on this.. The code is much better than mine though, 
// so I will keep it and take it as a learning experience.


// router.post("/login", jsonParser, async (req, res, next) => {
//   const { email, username, password } = req.body;

//   if (!password || (!email && !username)) {
//     return res.jsend.fail({ message: "Email or username and password are required." });
//   }

//   let user = await userService.getWithCredentials({ email, username });

//   if (!user) {
//     return res.jsend.fail({ result: "Incorrect credentials" });
//   }

//   crypto.pbkdf2(password, user.Salt, 310000, 32, 'sha256', (err, hashedPassword) => {
//     if (err) return next(err);

//     if (!crypto.timingSafeEqual(user.EncryptedPassword, hashedPassword)) {
//       return res.jsend.fail({ result: "Incorrect credentials" });
//     }

//    const token = jwt.sign(
//   { id: user.id, email: user.Email, role: user.role?.Role || 'User' },
//   process.env.TOKEN_SECRET,
//   { expiresIn: "1h" }
// );

//     res.jsend.success({ result: "You are logged in", "id": user.id, username: user.Username, email: user.Email, token });
//   });
// });


module.exports = router;