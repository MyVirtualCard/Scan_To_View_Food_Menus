import express from 'express';
import { LoginUser, RegisterUser,CurrentUser,LogOut,VerifyEmail, ResendVerifyEmail } from '../controllers/UserAuth.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';

let router=express();

router.post('/register',RegisterUser);
router.get('/verify-email',VerifyEmail);
router.post('/resend-verify-email',ResendVerifyEmail);
router.post('/login',LoginUser);
router.get('/logout',LogOut);
router.get('/current',ValidateToken,CurrentUser)

export default router;