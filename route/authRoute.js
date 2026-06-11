import express from "express";
import { forgotPassword, getMe, login, logout,refreshToken, resetPassword, setupAdmin, verifyOtp } from "../controller/authController.js";
import protect from '../middleware/authMiddleware.js'
import {otpLimiter, verifyLimiter} from '../middleware/rateLimiter.js'


const router = express.Router();

// public
router.post('/login', login)
router.post('/logout',                      logout)
router.post('/forgot-password',             otpLimiter, forgotPassword)
router.post('/reset-password',              resetPassword)
router.post('/setup',                       setupAdmin)   
router.post('/verify-otp',                  verifyLimiter, verifyOtp)
router.post('/refresh', refreshToken)
router.get('/me',                           protect, getMe)

export default router;