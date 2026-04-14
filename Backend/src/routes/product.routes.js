const express = require('express');
const router = express.Router();
const productController = require("../controllers/product.controller")
const authMiddleware = require("../middlewares/auth.middleware")


router.post("/create-product", authMiddleware.isSeller, productController.createProduct);
router.get("/get-all-products", productController.getAllProducts);
router.get("/get-seller-products", authMiddleware.isSeller, productController.getSellerProducts);
router.get("/get-product/:id", productController.getProductById);


router.post("/give-rating/:productId", authMiddleware.isUser, productController.giveRating);




module.exports = router;