import express from 'express';
import { CreateOrder,GetOrder } from '../controllers/Orders.controller.js';

let router=express.Router();

router.post('/send-to-owner',CreateOrder);
router.get('/:orderId',GetOrder)


export default router;
