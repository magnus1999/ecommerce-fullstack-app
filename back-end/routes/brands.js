var express = require('express');
var router = express.Router();
var db = require("../models");
var BrandService = require("../services/BrandService");
var brandService = new BrandService(db);
var { isAuth, isAdmin } = require("../middleware/middleware");

router.get("/", isAuth, isAdmin, async (req, res) => {

  /*  #swagger.tags = ['Brands']
      #swagger.description = 'Get all brands (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.responses[200] = {
        description: 'List of all brands',
        schema: { status: 'success', data: [{ id: 1, Name: 'Nike' }] }
      }
  */

  try {
    const brandList = await brandService.getAll();
    res.json({ status: 'success', data: brandList });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.get("/:id", isAuth, isAdmin, async (req, res) => {

  /*  #swagger.tags = ['Brands']
      #swagger.description = 'Get a specific brand by ID (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
      #swagger.responses[200] = {
        description: 'Brand found',
        schema: { status: 'success', data: { id: 1, Name: 'Nike' } }
      }
      #swagger.responses[404] = {
        description: 'Brand not found'
      }
  */

  try {
    const brand = await brandService.getOne(req.params.id);
    if (!brand || brand.IsDeleted) {
      return res.status(404).json({ status: 'fail', message: "Brand not found" });
    }
    res.json({ status: 'success', data: brand });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.post("/", isAuth, isAdmin, async (req, res) => {

  /*  #swagger.tags = ['Brands']
      #swagger.description = 'Create a new brand (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: { Name: 'NewBrand' }
      }
      #swagger.responses[201] = {
        description: 'Brand created',
        schema: { status: 'success', data: { id: 2, Name: 'NewBrand' } }
      }
  */

  try {
    const brand = await brandService.create(req.body.Name);
    res.status(201).json({ status: 'success', data: brand });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});



router.put("/:id", isAuth, isAdmin, async (req, res) => {

  /*  #swagger.tags = ['Brands']
      #swagger.description = 'Update a brand by ID (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
      #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: { Name: 'UpdatedBrand' }
      }
      #swagger.responses[200] = {
        description: 'Brand updated',
        schema: { status: 'success', data: { id: 2, Name: 'UpdatedBrand' } }
      }
      #swagger.responses[404] = { description: 'Brand not found' }
  */

  try {
    const updated = await brandService.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ status: 'fail', message: "Brand not found" });
    }
    res.json({ status: 'success', data: updated });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.delete("/:id", isAuth, isAdmin, async (req, res) => {

 /*  #swagger.tags = ['Brands']
      #swagger.description = 'Soft delete a brand by ID (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
      #swagger.responses[200] = { description: 'Brand soft-deleted' }
      #swagger.responses[404] = { description: 'Brand not found' }
  */

  try {
    const deleted = await brandService.softDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ status: 'fail', message: "Brand not found" });
    }
    res.json({ status: 'success', message: 'Brand soft-deleted' });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});

router.put("/restore/:id", isAuth, isAdmin, async (req, res) => {

 /*  #swagger.tags = ['Brands']
      #swagger.description = 'Restore a soft-deleted brand by ID (admin only)'
      #swagger.security = [{ "Bearer": [] }]
      #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer' }
      #swagger.responses[200] = {
        description: 'Brand restored',
        schema: { status: 'success', data: { id: 2, Name: 'RestoredBrand' } }
      }
      #swagger.responses[404] = { description: 'Brand not found' }
  */

  try {
    const restored = await brandService.restore(req.params.id);
    if (!restored) {
      return res.status(404).json({ status: 'fail', message: "Brand not found" });
    }
    res.json({ status: 'success', data: restored });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


module.exports = router;