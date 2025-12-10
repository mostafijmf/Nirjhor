import { body } from 'express-validator';

export const validateProductData = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 3, max: 120 })
    .withMessage('Product name must be at least 3-120 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 3, max: 3000 })
    .withMessage('Description must be at least 3-3000 characters'),
  body('price')
    .trim()
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('variants.*.size')
    .trim()
    .notEmpty()
    .withMessage('Product variant size is required'),
  body('variants.*.color')
    .trim()
    .notEmpty()
    .withMessage('Product variant color is required'),
  body('variants.*.sku')
    .trim()
    .notEmpty()
    .withMessage('Product variant sku is required'),
  body('variants.*.images')
    .isArray({ min: 1 })
    .withMessage('Product variant images is required')
];