"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateProductData = void 0;
const express_validator_1 = require("express-validator");
exports.validateProductData = [
    (0, express_validator_1.body)('name')
        .trim()
        .notEmpty()
        .withMessage('Product name is required')
        .isLength({ min: 3, max: 120 })
        .withMessage('Product name must be at least 3-120 characters'),
    (0, express_validator_1.body)('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ min: 3, max: 3000 })
        .withMessage('Description must be at least 3-3000 characters'),
    (0, express_validator_1.body)('price')
        .trim()
        .notEmpty()
        .withMessage('Price is required')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    (0, express_validator_1.body)('category')
        .trim()
        .notEmpty()
        .withMessage('Category is required'),
    (0, express_validator_1.body)('variants.*.size')
        .trim()
        .notEmpty()
        .withMessage('Product variant size is required'),
    (0, express_validator_1.body)('variants.*.color')
        .trim()
        .notEmpty()
        .withMessage('Product variant color is required'),
    (0, express_validator_1.body)('variants.*.sku')
        .trim()
        .notEmpty()
        .withMessage('Product variant sku is required'),
    (0, express_validator_1.body)('variants.*.images')
        .isArray({ min: 1 })
        .withMessage('Product variant images is required')
];
