import { Router } from 'express';
import { sendOtp, verifyOtp, googleAuth, refreshToken } from '../controllers/auth.controller';

const router = Router();

// Send OTP
router.post('/send-otp', sendOtp);

// Verify OTP
router.post('/verify-otp', verifyOtp);

// Google Auth
router.post('/google', googleAuth);

// Refresh Token
router.post('/refresh', refreshToken);

export default router;
