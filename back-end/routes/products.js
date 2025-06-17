var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin } = require("../middleware/middleware");
var ProductService = require("../services/ProductService");
var productService = new ProductService(db);
var bodyParser = require("body-parser")
var jsonParser = bodyParser.json()



router.get('/', async (req, res, next) => {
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


router.get('/admin', isAuth, isAdmin, async (req, res, next) => {
    console.log('Hello');
    try {
        console.log('Hello');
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
        console.log('Hello');
        res.status(400).json({ error: err.message });
    }
});

router.get('/admin/:id', async (req, res, next) => {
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

router.get('/:id', async (req, res, next) => {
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
    try {
        const product = await productService.create(req.body);
        res.json({ message: 'Product added', data: product });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', isAuth, isAdmin, async (req, res, next) => {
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

module.exports = router;