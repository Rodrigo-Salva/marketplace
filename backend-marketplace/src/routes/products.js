const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const verifyToken = require('../middlewares/verifyToken');
const requireRole = require('../middlewares/requireRole');
const upload = require('../middlewares/upload');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', verifyToken, requireRole('ADMIN'), upload.single('imagen'), productController.createProduct);
router.put('/:id', verifyToken, requireRole('ADMIN'), upload.single('imagen'), productController.updateProduct);
router.delete('/:id', verifyToken, requireRole('ADMIN'), productController.deleteProduct);

module.exports = router;
