import express from 'express';
import { isAdmin, isLoggedIn } from '../middlewares/auth';
import { adminGetUsers, getUserById, getUserProfileByToken, updateUserById, updateUserPasswordById } from '../controllers/userController';

const userRouter = express.Router();

userRouter.get('/', isLoggedIn, isAdmin, adminGetUsers);
userRouter.get('/get-profile', isLoggedIn, getUserProfileByToken);
userRouter.patch('/:id', isLoggedIn, updateUserById);
userRouter.patch('/update-password/:id', isLoggedIn, updateUserPasswordById);
userRouter.get('/:id', isLoggedIn, getUserById);

export default userRouter;
