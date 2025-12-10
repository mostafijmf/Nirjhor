import { body } from 'express-validator';

export const validateCategoryData = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ max: 31, min: 3 })
    .withMessage('Category name should be at least 3-31 characters'),
  // body('slug')
  //   .trim()
  //   .notEmpty()
  //   .withMessage('Slug is missing')
];