var express = require('express');
var router = express.Router();
var axios = require('axios');
var db = require("../models");
var { isAuth, isAdmin } = require("../middleware/middleware");
const crypto = require('crypto');
const CartItemService = require('../services/CartItemService');
const cartItemService = new CartItemService(db);
const ProductService = require('../services/ProductService');
const productService = new ProductService(db);
const CartService = require('../services/CartService');
const cartService = new CartService(db, cartItemService, productService);
const UserService = require('../services/UserService');
const userService = new UserService(db, cartService);
const CategoryService = require("../services/CategoryService");
const categoryService = new CategoryService(db);
const BrandService = require("../services/BrandService");
const brandService = new BrandService(db);

router.post('/', async (req, res, next) => {

/*  #swagger.tags = ['Database']
    #swagger.description = 'Initializes the database with roles, memberships, statuses, admin user, and product data from external API'
    #swagger.responses[200] = {
      description: 'Database initialized successfully',
      schema: {
        message: 'Products initialized successfully'
      }
    }
    #swagger.responses[400] = {
      description: 'Database already initialized',
      schema: {
        status: 'fail',
        message: 'Database already initialized.'
      }
    }
    #swagger.responses[500] = {
      description: 'Server/database error',
      schema: {
        error: 'Database initialization failed'
      }
    }
*/

    try {
    const existingAdmin = await userService.getOneByEmail('admin@noroff.no');
    if (existingAdmin) {
      return res.status(400).json({ status: 'fail', message: 'Database already initialized.' });
    }

      await db.Role.bulkCreate([
      { id: 1, Role: 'Admin' },
      { id: 2, Role: 'User' }
    ]);

      await db.Membership.bulkCreate([
      { id: 1, Name: 'Bronze', Discount: 0 },
      { id: 2, Name: 'Silver', Discount: 15 },
      { id: 3, Name: 'Gold', Discount: 30 }
    ]);

      await db.Status.bulkCreate([
        { id: 1, Name: 'In Progress' },
        { id: 2, Name: 'Ordered' },
        { id: 3, Name: 'Completed' },
        ]);

        const salt = crypto.randomBytes(16);
    crypto.pbkdf2('P@ssword2023', salt, 310000, 32, 'sha256', async (err, hashedPassword) => {
      if (err) throw err;

      await userService.create(
        'Admin',
        'Support',
        'Admin',
        'admin@noroff.no',
        hashedPassword,
        salt,
        'Online',
        '911',
        1, 
      );


        const response = await axios.get('http://backend.restapi.co.za/items/products');

        const products = response.data.data;

        const brandMap = {};
        const categoryMap = {};

        const uniqueBrands = [...new Set(products.map(product => product.brand))];
        for (const brand of uniqueBrands) {
            const existingBrand = await brandService.getOneByName(brand);
            if (!existingBrand) {
                const newBrand = await brandService.create(brand);
                brandMap[brand] = newBrand.id;
            } else {
                brandMap[brand] = existingBrand.id;
            }
        }


        const uniqueCategories = [...new Set(products.map(product => product.category))];
        for (const category of uniqueCategories) {
            const existingCategory = await categoryService.getOneByName(category);
            if (!existingCategory) {
                const newCategory = await categoryService.create(category);
                categoryMap[category] = newCategory.id;
            } else {
                categoryMap[category] = existingCategory.id;
            }
        }

        for (const product of products) {
            const existingProduct = await productService.getOneByName(product.name);
            if (!existingProduct) {
                await productService.create({
                    CategoryId: categoryMap[product.category],
                    BrandId: brandMap[product.brand],
                    ImgUrl: product.imgurl,
                    Name: product.name,
                    Description: product.description,
                    Price: product.price,
                    Quantity: product.quantity,
                    DateAdded: product.date_added
                });
            }
        }
        res.json({ message: 'Products initialized successfully' });
      });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database initialization failed' });
    }
});

module.exports = router;
