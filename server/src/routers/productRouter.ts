import express from 'express';
import { isAdmin, isLoggedIn } from '../middlewares/auth';
import { validateProductData } from '../validators/product';
import { runValidation } from '../validators';
import { createProduct, deleteProductById, getAllProducts, getProductBySlug, updateProductById } from '../controllers/productController';

const productRouter = express.Router();

productRouter.get('/', getAllProducts);
productRouter.get('/:slug', getProductBySlug);
productRouter.post('/', isLoggedIn, isAdmin, validateProductData, runValidation, createProduct);
productRouter.patch('/:id', isLoggedIn, isAdmin, updateProductById);
productRouter.delete('/:id', isLoggedIn, isAdmin, deleteProductById);

export default productRouter;
