import express from 'express';
import { CreateOrder,GetOrder, GetOrderFormShop } from '../controllers/Orders.controller.js';

let router=express.Router();

router.post('/send-to-owner',CreateOrder);
router.get('/:orderId',GetOrder);
router.get('/allOrderShop/:shopUsername',GetOrderFormShop)


export default router;
