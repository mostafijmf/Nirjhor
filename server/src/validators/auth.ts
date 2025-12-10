import { body } from 'express-validator';
import { isValidPhoneNumber } from 'libphonenumber-js';

export const validateRegisterData = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 31, min: 3 })
    .withMessage('Name should be at least 3-31 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Invalid email address'),
  body('password')
    .trim()
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password should be at least 6 characters'),
  // body('phone')
  //   .trim()
  //   .notEmpty()
  //   .withMessage('Phone number is required')
  //   .custom((phone) => {
  //     console.log("Phone : ", phone);
  //     if (!isValidPhoneNumber(phone, "QA"))
  //       throw new Error('Invalid phone number');
  //     return true;
  //   })
  // body('image')
  //   .custom((value, { req }) => {
  //     if (!req.file || !req.file.buffer) throw new Error('User image is required');
  //     return true;
  //   })
  //   .withMessage('User image is required')
];

// { phone_email, password, keep_login }

export const validateLoginData = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required'),
  body('password')
    .trim()
    .notEmpty()
    .withMessage('Password is required')
];

export const validateUpdatePassword = [
  body('oldPassword')
    .trim()
    .notEmpty()
    .withMessage('Old password is required')
    .isLength({ min: 6 })
    .withMessage('Password should be at least 6 characters'),
  body('newPassword')
    .trim()
    .notEmpty()
    .withMessage('New password is required')
    .isLength({ min: 6 })
    .withMessage('Password should be at least 6 characters'),
];

export const validateResetPasswordRequest = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Invalid email address'),
];

export const validateResetPassword = [
  body('token')
    .trim()
    .notEmpty()
    .withMessage('Token is missing'),
  body('newPassword')
    .trim()
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password should be at least 6 characters'),
];
