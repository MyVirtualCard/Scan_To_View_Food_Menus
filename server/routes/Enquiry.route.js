
import express from 'express';
import { CreateEnquiry,GetEnquiry, GetEnquiryFormShop } from '../controllers/Enquiry.controller.js';

let router=express.Router();

router.post('/send-to-owner',CreateEnquiry);
router.get('/allEnquiryShop/:shopUsername',GetEnquiryFormShop)
router.get('/:enquiryId',GetEnquiry);



export default router;
