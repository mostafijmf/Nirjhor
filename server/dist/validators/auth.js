"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateResetPassword = exports.validateResetPasswordRequest = exports.validateUpdatePassword = exports.validateLoginData = exports.validateRegisterData = void 0;
const express_validator_1 = require("express-validator");
const libphonenumber_js_1 = require("libphonenumber-js");
exports.validateRegisterData = [
    (0, express_validator_1.body)('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ max: 31, min: 3 })
        .withMessage('Name should be at least 3-31 characters'),
    (0, express_validator_1.body)('email')
        .trim()
        .notEmpty()
        .withMessage('Email address is required')
        .isEmail()
        .withMessage('Invalid email address'),
    (0, express_validator_1.body)('password')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password should be at least 6 characters'),
    (0, express_validator_1.body)('phone')
        .trim()
        .notEmpty()
        .withMessage('Phone number is required')
        .custom((phone) => {
        console.log("Phone : ", phone);
        if (!(0, libphonenumber_js_1.isValidPhoneNumber)(phone, "QA"))
            throw new Error('Invalid phone number');
        return true;
    })
    // body('image')
    //   .custom((value, { req }) => {
    //     if (!req.file || !req.file.buffer) throw new Error('User image is required');
    //     return true;
    //   })
    //   .withMessage('User image is required')
];
// { phone_email, password, keep_login }
exports.validateLoginData = [
    (0, express_validator_1.body)('phone_email')
        .trim()
        .notEmpty()
        .withMessage('Phone or Email is required'),
    (0, express_validator_1.body)('password')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
];
exports.validateUpdatePassword = [
    (0, express_validator_1.body)('oldPassword')
        .trim()
        .notEmpty()
        .withMessage('Old password is required')
        .isLength({ min: 6 })
        .withMessage('Password should be at least 6 characters'),
    (0, express_validator_1.body)('newPassword')
        .trim()
        .notEmpty()
        .withMessage('New password is required')
        .isLength({ min: 6 })
        .withMessage('Password should be at least 6 characters'),
];
exports.validateResetPasswordRequest = [
    (0, express_validator_1.body)('email')
        .trim()
        .notEmpty()
        .withMessage('Email address is required')
        .isEmail()
        .withMessage('Invalid email address'),
];
exports.validateResetPassword = [
    (0, express_validator_1.body)('token')
        .trim()
        .notEmpty()
        .withMessage('Token is missing'),
    (0, express_validator_1.body)('newPassword')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password should be at least 6 characters'),
];
