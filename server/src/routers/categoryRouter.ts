import express from 'express';
import { validateCategoryData } from '../validators/category';
import { runValidation } from '../validators';
import { isAdmin, isLoggedIn } from '../middlewares/auth';
import {
  createCategory,
  deleteCategoryById,
  getAllCategories,
  updateCategoryById
} from '../controllers/categoryController';

const categoryRouter = express.Router();

categoryRouter.post('/', isLoggedIn, isAdmin, validateCategoryData, runValidation, createCategory);
categoryRouter.patch(
  '/:id',
  isLoggedIn,
  isAdmin,
  // validateCategoryData, 
  // runValidation, 
  updateCategoryById
);
categoryRouter.delete('/:id', isLoggedIn, isAdmin, deleteCategoryById);
categoryRouter.get('/', getAllCategories);

export default categoryRouter;
