import express from 'express';
import { CreateOrder,GetOrder, GetOrderFormShop } from '../controllers/Orders.controller.js';

let router=express.Router();

router.post('/send-to-owner',CreateOrder);
router.get('/allOrderShop/:shopUsername',GetOrderFormShop);




router.get('/:orderId',GetOrder);



export default router;