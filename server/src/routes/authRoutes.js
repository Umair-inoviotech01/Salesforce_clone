import { Router } from 'express';
import {
  forgotPassword,
  getMe,
  googleLogin,
  login,
  logout,
  register,
  requestVerificationCode,
  resendVerification,
  ssoLogin,
  updateLocale,
  updateProfile,
  verifyEmail,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/request-code', requestVerificationCode);
router.post('/verify-email', verifyEmail);
router.post('/resend-verification', resendVerification);
router.post('/login', login);
router.post('/google', googleLogin);
router.post('/sso', ssoLogin);
router.post('/forgot-password', forgotPassword);
router.get('/me', protect, getMe);
router.patch('/profile', protect, updateProfile);
router.patch('/locale', protect, updateLocale);
router.post('/logout', logout);

export default router;
