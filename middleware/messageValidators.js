import { CONSTRAINTS, validateMessage } from './sharedRules.js';

// ===== CREATE =====
export const validateCreateMessage = [
  validateMessage('title', CONSTRAINTS.TITLE),
  validateMessage('content', CONSTRAINTS.CONTENT),
];

// ===== READ ===== - no validation needed
// ===== UPDATE ===== - no validation needed
// ===== DELETE ===== - no validation needed
