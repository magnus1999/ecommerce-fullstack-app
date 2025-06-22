var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin  } = require("../middleware/middleware");
var CategoryService = require("../services/CategoryService");
var categoryService = new CategoryService(db);


router.get('/', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Get all categories'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
      description: 'List of categories',
      schema: {
        status: 'success',
        data: [
          { id: 1, Name: 'Electronics', IsDeleted: false }
        ]
      }
    }
*/

  try {
    const categories = await categoryService.getAll();
    res.json({ status: 'success', data: categories });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.get('/:id', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Get a category by ID'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'Category ID'
    }
    #swagger.responses[200] = {
      description: 'Single category found',
      schema: {
        status: 'success',
        data: { id: 1, Name: 'Electronics', IsDeleted: false }
      }
    }
    #swagger.responses[404] = {
      description: 'Category not found'
    }
*/

  try {
    const category = await categoryService.getOne(req.params.id);
    if (!category || category.IsDeleted) {
      return res.status(404).json({ status: 'fail', message: "Category not found." });
    }
    res.json({ status: 'success', data: category });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.post('/', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Create a new category'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            Name: 'New Category'
        }
    }
    #swagger.responses[201] = {
        description: 'Category successfully created',
        schema: {
            status: 'success',
            message: 'Category created',
            data: {
                id: 2,
                Name: 'New Category',
                IsDeleted: false
            }
        }
    }
*/

  try {
    const category = await categoryService.create(req.body.Name);
    res.status(201).json({ status: 'success', message: 'Category created', data: category });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});



router.put('/:id', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Update an existing category'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'Category ID'
    }
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: {
            Name: 'Updated Category Name'
          }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Category successfully updated',
      schema: {
        status: 'success',
        message: 'Category updated',
        data: { id: 1, Name: 'Updated Category Name', IsDeleted: false }
      }
    }
    #swagger.responses[404] = {
      description: 'Category not found'
    }
*/

  try {
    const updated = await categoryService.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ status: 'fail', message: "Category not found." });
    }
    res.json({ status: 'success', message: 'Category updated', data: updated });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.delete('/:id', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Soft delete a category'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'Category ID'
    }
    #swagger.responses[200] = {
      description: 'Category soft-deleted',
      schema: {
        status: 'success',
        message: 'Category deleted'
      }
    }
    #swagger.responses[404] = {
      description: 'Category not found'
    }
*/

  try {
    const deleted = await categoryService.softDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ status: 'fail', message: "Category not found." });
    }
    res.json({ status: 'success', message: 'Category deleted' });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});

router.put('/restore/:id', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Categories']
    #swagger.description = 'Restore a soft-deleted category'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'Category ID'
    }
    #swagger.responses[200] = {
      description: 'Category restored successfully',
      schema: {
        status: 'success',
        message: 'Category restored',
        data: { id: 1, Name: 'Electronics', IsDeleted: false }
      }
    }
    #swagger.responses[404] = {
      description: 'Category not found'
    }
*/

  try {
    const restored = await categoryService.restore(req.params.id);
    if (!restored) {
      return res.status(404).json({ status: 'fail', message: "Category not found." });
    }
    res.json({ status: 'success', message: 'Category restored', data: restored });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


module.exports = router;