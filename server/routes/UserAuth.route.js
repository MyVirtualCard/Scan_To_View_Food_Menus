import express from 'express';
import { LoginUser, RegisterUser,CurrentUser,LogOut,VerifyEmail, ResendVerifyEmail, getUserPlanStatus,GetAllUsers,AdminCreateUser,GetSpecificUserData, ForgotPassword, ResetPassword } from '../controllers/UserAuth.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';

let router=express();

router.post('/register',RegisterUser);
router.post('/client/register',AdminCreateUser);
router.get('/verify-email',VerifyEmail);
router.post('/resend-verify-email',ResendVerifyEmail);
router.post('/login',LoginUser);
router.get('/logout',LogOut);
router.post("/forgot-password", ForgotPassword);
router.post("/reset-password", ResetPassword);

router.get('/current',ValidateToken,CurrentUser)
router.get("/plan-status", ValidateToken, getUserPlanStatus);
router.get('/alluser',GetAllUsers);

router.get("/impersonate/:id",GetSpecificUserData)

export default router;