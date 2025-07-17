import express from 'express';
import { CreateOrder } from '../controllers/Orders.controller.js';

let router=express.Router();

router.post('/send-to-owner',CreateOrder);


export default router;