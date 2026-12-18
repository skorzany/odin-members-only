import { body } from 'express-validator';

import * as userService from '../services/userService.js';

import { CONSTRAINTS, validateFirstLastName } from './sharedRules.js';

// ===== CREATE =====
export const validateRegister = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username requires at least one non-whitespace character.')
    .bail()

    .isLength(CONSTRAINTS.USER)
    .withMessage(
      `E-mail length must be between ${CONSTRAINTS.EMAIL.min} to ${CONSTRAINTS.EMAIL.max} characters inclusive.`,
    )
    .bail()

    .isEmail()
    .withMessage('Enter a valid e-mail address.')
    .bail()

    .custom(async (email) => {
      const existingUser = await userService.findUsername(email);
      if (existingUser) throw new Error('E-mail already in use.');
      return true;
    })
    .bail()

    .normalizeEmail(),

  validateFirstLastName('firstName', CONSTRAINTS.NAME),

  validateFirstLastName('lastName', CONSTRAINTS.NAME),

  body('admin').default(false).toBoolean(),

  body('password')
    .notEmpty()
    .withMessage('Enter password.')
    .bail()

    .isLength(CONSTRAINTS.PASSWORD)
    .withMessage(
      `Password length must be between ${CONSTRAINTS.PASSWORD.min} to ${CONSTRAINTS.PASSWORD.max} characters inclusive.`,
    )
    .bail()

    .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .withMessage('Password requires at least one letter and one number.'),

  body('passwordConfirm')
    .notEmpty()
    .withMessage('Confirm password.')
    .bail()

    .custom((value, { req }) => {
      if (value !== req.body.password)
        throw new Error('Passwords do not match.');
      return true;
    }),
];

// ===== READ =====
export const validateLogin = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username requires at least one non-whitespace character.')
    .bail()

    .isEmail()
    .withMessage('Enter valid e-mail address.')
    .bail()

    .normalizeEmail(),

  body('password').notEmpty().withMessage('Enter password.'),
];

// ===== UPDATE =====
export const validateStatusChange = [
  body('secret')
    .notEmpty()
    .withMessage('Enter secret.')
    .bail()

    .custom((value) => {
      if (value !== process.env.SECRET) throw new Error('Invalid secret.');
      return true;
    }),
];

// ===== DELETE ===== - no validation needed
