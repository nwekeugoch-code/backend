import { Router } from 'express';
import { body } from 'express-validator';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController';
import validateRequest from '../middleware/validateRequest';

const router = Router();

// GET all products
router.get('/', getProducts);

// GET product by id
router.get('/:id', getProductById);

// POST create product
router.post(
  '/',
  [
    body('id').isString().notEmpty(),
    body('category').isIn(['drinking-yoghurt', 'greek-yoghurt', 'specialty']),
    body('name').isString().notEmpty(),
    body('sizes').isArray(),
    body('image').isString().notEmpty(),
    body('description').isString().notEmpty(),
  ],
  validateRequest,
  createProduct
);

// PUT update product
router.put(
  '/:id',
  [
    body('category').optional().isIn(['drinking-yoghurt', 'greek-yoghurt', 'specialty']),
  ],
  validateRequest,
  updateProduct
);

// DELETE product
router.delete('/:id', deleteProduct);

export default router;