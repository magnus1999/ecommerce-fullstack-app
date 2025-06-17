var express = require('express');
var router = express.Router();
var db = require("../models");
var BrandService = require("../services/BrandService");
var brandService = new BrandService(db);
var { isAuth, isAdmin } = require("../middleware/middleware");

router.get("/", isAuth, isAdmin, async (req, res) => {
  try {
    const brandList = await brandService.getAll();
    res.json({ status: 'success', data: brandList });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.get("/:id", isAuth, isAdmin, async (req, res) => {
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
  try {
    const brand = await brandService.create(req.body.Name);
    res.status(201).json({ status: 'success', data: brand });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


router.put("/:id", isAuth, isAdmin, async (req, res) => {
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


module.exports = router;