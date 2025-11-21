import express from 'express';
import { 
  getUserOrders, 
  createOrder, 
  deleteOrder, 
  clearUserOrders 
} from '../controllers/orderController.js';

const router = express.Router();

router.get('/:userId', getUserOrders);
router.post('/', createOrder);
router.delete('/:orderId', deleteOrder);
router.delete('/user/:userId', clearUserOrders);

export default router;