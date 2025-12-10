import express from 'express';
import {
  handleLogin,
  handleLogout,
  validateAuthToken,
  handleRegister,
  verifyUserAccount,
  updatePasswordById,
  resetPasswordRequest,
  resetPassword
} from '../controllers/authController';
import { validateLoginData, validateRegisterData, validateResetPassword, validateResetPasswordRequest, validateUpdatePassword } from '../validators/auth';
import { runValidation } from '../validators';
import { isLoggedIn, isLoggedOut } from '../middlewares/auth';

const authRouter = express.Router();

authRouter.post('/register', isLoggedOut, validateRegisterData, runValidation, handleRegister);
authRouter.post('/verify', verifyUserAccount);
authRouter.post('/login', validateLoginData, runValidation, isLoggedOut, handleLogin);
authRouter.post('/logout', isLoggedIn, handleLogout);
authRouter.patch("/validate-token", validateAuthToken);
authRouter.post("/reset-password-request", validateResetPasswordRequest, runValidation, resetPasswordRequest);
authRouter.patch("/reset-password", validateResetPassword, runValidation, resetPassword);
authRouter.patch("/update-password/:id", validateUpdatePassword, runValidation, updatePasswordById);

export default authRouter;