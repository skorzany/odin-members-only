import { param } from 'express-validator';

import * as messageService from '../services/messageService.js';

import { CONSTRAINTS, validateMessage } from './sharedRules.js';

// ===== CREATE =====
export const validateCreateMessage = [
  validateMessage('title', CONSTRAINTS.TITLE),
  validateMessage('content', CONSTRAINTS.CONTENT),
];

// ===== READ ===== - no validation needed
// ===== UPDATE ===== - no validation needed
// ===== DELETE =====
export const validateDeleteMessage = [
  param('messageId')
    .isInt({ min: 1 })
    .withMessage('Message id must be a positive integer.')
    .bail()

    .custom(async (value) => {
      const exists = await messageService.getMessage(value);
      if (!exists) throw new Error(`Message with id: ${value} does not exist.`);
      return true;
    }),
];
