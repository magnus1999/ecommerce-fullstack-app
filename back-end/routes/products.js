var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin } = require("../middleware/middleware");
var ProductService = require("../services/ProductService");
var productService = new ProductService(db);
var bodyParser = require("body-parser")
var jsonParser = bodyParser.json()



router.get('/', async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Get a list of all public products.'
    #swagger.responses[200] = {
      description: 'Products retrieved successfully',
      schema: {
        status: 'success',
        statusCode: 200,
        data: {
          result: 'Products found',
          productList: [
            {
              id: 1,
              Name: 'Product A',
              Description: 'Details',
              Price: 100.0,
              Quantity: 5,
              DateAdded: '2023-01-01',
              ImgUrl: 'http://example.com',
              category: { Name: 'Phones' },
              brand: { Name: 'Apple' }
            }
          ]
        }
      }
    }
*/

    try {
        const productList = await productService.getAll();

         if( !productList ) {
            return res.status(404).json({ status: 'fail', message: 'No products found'});
        }

        return res.status(200).json({ 
            status: 'success',
            statusCode: 200, 
            data: {
                result: 'Products found',
                productList
     }});
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


//I was having trouble when I tried to integrate the admin route and public route
//into the same get method, so I just created a seperate for admin

router.get('/admin', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Get all products (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
      description: 'Admin product list',
      schema: {
        status: 'success',
        statusCode: 200,
        data: {
          result: 'Products found',
          productList: []
        }
      }
    }
*/
    
    try {
        const productList = await productService.getAllAdmin();

        if( !productList ) {
            return res.status(404).json({ status: 'fail', message: 'No products found'});
        }

        return res.status(200).json({
            status: 'success',
            statusCode: 200, 
            data: {
                result: 'Products found',
                productList
            }
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/admin/:id', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Get a specific product by ID (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
    #swagger.responses[200] = {
      description: 'Product retrieved',
      schema: {
        status: 'success',
        statusCode: 200,
        data: {
          result: 'Product found',
          product: { id: 1, Name: 'Product A' }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Product not found',
      schema: { error: 'Product not found.' }
    }
*/

    try {
        const product = await productService.getOneAdmin(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }
         return res.status(200).json({ 
            status: 'success',
            statusCode: 200, 
            data: {
                result: 'Product found',
                product
     }});
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/deleted', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Get soft-deleted products (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
      description: 'Deleted products list',
      schema: {
        status: 'success',
        message: 'No deleted products',
        data: []
      }
    }
*/
    
    try {
        const deletedProducts = await productService.getDeleted();

        if( !deletedProducts || deletedProducts.length === 0) {
            return res.status(200).json({ status: 'success', message: 'No deleted products', data: []})
        }
        res.status(200).json({ status: 'success', data: deletedProducts });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//I have to have this all the way down here or it will intefere with the 
// "/deleted" route above apparently. who knew?

router.get('/:id', async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Get a single product by ID.'
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
    #swagger.responses[200] = {
      description: 'Product found',
      schema: {
        status: 'success',
        statusCode: 200,
        data: {
          result: 'Product found',
          product: { id: 1, Name: 'Product A' }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Product not found',
      schema: { error: 'Product not found.' }
    }
*/

    try {
        const product = await productService.getOne(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }
         return res.status(200).json({ 
            status: 'success',
            statusCode: 200, 
            data: {
                result: 'Product found',
                product
     }});
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.post('/add', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Add a new product (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
          Name: "Test Product",
          Description: "This is a test product",
          ImgUrl: "http://example.com/image.png",
          Price: 99.99,
          Quantity: 40,
          DateAdded: "2025-06-07",
          CategoryId: 1,
          BrandId: 1
        }
    }
    #swagger.responses[200] = {
      description: 'Product added successfully',
      schema: {
        message: 'Product added',
        data: {
          id: 16,
          Name: 'Test Product',
          Description: 'This is a test product',
          ImgUrl: 'http://example.com/image.png',
          Price: 99.99,
          Quantity: 40,
          DateAdded: '2025-06-07T00:00:00.000Z',
          CategoryId: 1,
          BrandId: 1
        }
      }
    }
*/

    try {
        const product = await productService.create(req.body);
        res.json({ message: 'Product added', data: product });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Update an existing product by ID (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'ID of the product to update'
    }
    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
          Name: "Updated Product",
          Description: "Updated description",
          ImgUrl: "http://example.com/image.png",
          Price: 79.99,
          Quantity: 50,
          CategoryId: 1,
          BrandId: 1
        }
    }
    #swagger.responses[200] = {
      description: 'Product updated successfully',
      schema: {
        message: 'Product updated successfully.',
        data: {
          id: 16,
          Name: 'Updated Product',
          Description: 'Updated description',
          Price: 79.99,
          Quantity: 50,
          ImgUrl: 'http://example.com/image.png',
          CategoryId: 1,
          BrandId: 1
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Product not found',
      schema: { error: 'Product not found.' }
    }
*/

    try {
        const product = await productService.update(req.params.id, req.body);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }
        res.json({ message: 'Product updated successfully.', data: product });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Soft delete a product by ID (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
    #swagger.responses[200] = {
      description: 'Product soft-deleted',
      schema: { message: 'Product deleted successfully.' }
    }
    #swagger.responses[404] = {
      description: 'Product not found',
      schema: { error: 'Product not found.' }
    }
*/

    try {
        const product = await productService.softDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }
        res.json({ message: 'Product deleted successfully.' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/restore/:id', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Products']
    #swagger.description = 'Restore a soft-deleted product by ID (Admin only).'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
    #swagger.responses[200] = {
      description: 'Product restored',
      schema: { message: 'Product restored successfully.', data: { id: 3, Name: 'Restored Product' } }
    }
    #swagger.responses[404] = {
      description: 'Product not found',
      schema: { error: 'Product not found.' }
    }
*/

    try {
        const product = await productService.restore(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }
        res.json({ message: 'Product restored successfully.', data: product });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;