var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin } = require("../middleware/middleware");
const CartItemService = require('../services/CartItemService');
const cartItemService = new CartItemService(db);
const ProductService = require('../services/ProductService');
const productService = new ProductService(db);
const CartService = require('../services/CartService');
const cartService = new CartService(db, cartItemService, productService);
const UserService = require('../services/UserService');
const userService = new UserService(db, cartService);


/* GET users listing. */
router.get('/', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Users']
    #swagger.description = 'Get all users'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
        description: 'List of users retrieved successfully',
        schema: [
          {
            id: 1,
            Username: "johndoe",
            Email: "johndoe@example.com",
            RoleId: 2,
            IsDeleted: false
          }
        ]
    }
*/

	try {
		const users = await userService.getAll();
		res.json(users);
	} catch (err) {
		res.status(500).json({ error: 'Database error', details: err.message });
	}
});

router.get('/deleted', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Users']
    #swagger.description = 'Get all soft-deleted users'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
        description: 'Deleted users retrieved successfully',
        schema: [
          {
            id: 3,
            Username: "deleteduser",
            Email: "deleted@example.com",
            IsDeleted: true
          }
        ]
    }
*/

  try {
    const deletedUsers = await userService.getDeletedUsers();
    res.json(deletedUsers);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

router.get('/:email', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Users']
    #swagger.description = 'Get user by email'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['email'] = {
        in: 'path',
        required: true,
        type: 'string'
    }
    #swagger.responses[200] = {
        description: 'User found',
        schema: {
          id: 1,
          Username: "johndoe",
          Email: "johndoe@example.com",
          RoleId: 2,
          IsDeleted: false
        }
    }
    #swagger.responses[404] = {
        description: 'User not found'
    }
*/

  try {
    const user = await userService.getOne(req.params.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});


router.put('/:email', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Users']
    #swagger.description = 'Update user details by email'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['email'] = {
        in: 'path',
        required: true,
        type: 'string'
    }
    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            firstname: "John",
            lastname: "Doe",
            address: "New Street 42",
            phone: "12345678"
        }
    }
      #swagger.responses[200] = {
        description: 'User updated successfully',
        schema: {
            message: "User updated successfully",
            user: {
                id: 2,
                FirstName: "Markus",
                LastName: "Hellcat",
                Username: "john123",
                Email: "john@example.com",
                Address: "New address",
                PhoneNumber: "12345678",
                IsDeleted: false,
                role: {
                    Role: "User"
                },
                membership: {
                    Name: "Bronze",
                    Discount: 0
                }
            }
        }
    }
*/

  try {
    const user = await userService.update(req.params.email, req.body);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User updated successfully', user });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

router.delete('/:email', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Users']
    #swagger.description = 'Soft delete a user by email'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['email'] = {
        in: 'path',
        required: true,
        type: 'string'
    }
    #swagger.responses[200] = {
        description: 'User deleted successfully',
        schema: {
          message: "User deleted successfully"
        }
    }
    #swagger.responses[404] = {
        description: 'User not found'
    }
*/

  try {
    const user = await userService.softDelete(req.params.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

module.exports = router;
