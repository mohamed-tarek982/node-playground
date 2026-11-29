const express = require("express");

const adminController = require("../controllers/admin");
const isAuth = require("../middleware/isAuth");

const router = express.Router();

// GET /admin/add-product
router.get("/add-product", adminController.getAddProduct);

// POST /admin/product-details
router.post("/add-product", adminController.postAddProduct);

// GET/POST /admin/edit-product/:id
router.get("/edit-product/:id", isAuth, adminController.getEditProduct);

router.post("/edit-product/:id", isAuth, adminController.postEditProduct);

// POST /admin/delete-product/:id
router.post("/delete-product/:id", isAuth, adminController.postDeleteProduct);

module.exports = router;
