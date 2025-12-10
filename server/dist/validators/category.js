"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCategoryData = void 0;
const express_validator_1 = require("express-validator");
exports.validateCategoryData = [
    (0, express_validator_1.body)('name')
        .trim()
        .notEmpty()
        .withMessage('Category name is required')
        .isLength({ max: 31, min: 3 })
        .withMessage('Category name should be at least 3-31 characters'),
    (0, express_validator_1.body)('slug')
        .trim()
        .notEmpty()
        .withMessage('Slug is missing')
];
