import express from 'express';
import { LoginUser, RegisterUser,CurrentUser,LogOut,VerifyEmail, ResendVerifyEmail, getUserPlanStatus } from '../controllers/UserAuth.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';

let router=express();

router.post('/register',RegisterUser);
router.get('/verify-email',VerifyEmail);
router.post('/resend-verify-email',ResendVerifyEmail);
router.post('/login',LoginUser);
router.get('/logout',LogOut);
router.get('/current',ValidateToken,CurrentUser)
router.get("/plan-status", ValidateToken, getUserPlanStatus);

export default router;