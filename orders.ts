import { Router } from 'express';
import { body } from 'express-validator';
import { getOrders, getOrderById, createOrder } from '../controllers/orderController';
import validateRequest from '../middleware/validateRequest';

const router = Router();

// GET all orders
router.get('/', getOrders);

// GET order by orderId
router.get('/:id', getOrderById);

// POST create order
router.post(
  '/',
  [
    body('customer.firstName').isString().notEmpty(),
    body('customer.lastName').isString().notEmpty(),
    body('customer.email').isEmail(),
    body('customer.phone').isString().notEmpty(),
    body('shipping.address').isString().notEmpty(),
    body('shipping.city').isString().notEmpty(),
    body('shipping.state').isString().notEmpty(),
    body('items').isArray({ min: 1 }),
    body('subtotal').isNumeric(),
    body('deliveryFee').isNumeric(),
    body('total').isNumeric(),
    body('paymentMethod').isIn(['online', 'whatsapp'])
  ],
  validateRequest,
  createOrder
);

export default router;