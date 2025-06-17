var express = require('express');
var router = express.Router();
var db = require("../models");
var { isAuth, isAdmin  } = require("../middleware/middleware");
var CategoryService = require("../services/CategoryService");
var categoryService = new CategoryService(db);


router.get('/', isAuth, isAdmin, async (req, res) => {
  try {
    const categories = await categoryService.getAll();
    res.json({ status: 'success', data: categories });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.get('/:id', isAuth, isAdmin, async (req, res) => {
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
  try {
    const category = await categoryService.create(req.body.Name);
    res.status(201).json({ status: 'success', message: 'Category created', data: category });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.put('/:id', isAuth, isAdmin, async (req, res) => {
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


module.exports = router;