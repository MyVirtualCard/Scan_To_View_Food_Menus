import express from 'express';
import { LoginUser, RegisterUser,CurrentUser,LogOut } from '../controllers/UserAuth.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';
let router=express();

router.post('/register',RegisterUser);
router.post('/login',LoginUser);
router.get('/logout',LogOut);
router.get('/current',ValidateToken,CurrentUser)

export default router;