import { body } from 'express-validator';

// ===== CONSTRAINTS =====
export const CONSTRAINTS = {
  // message
  CONTENT: { min: 5, max: 255 },
  TITLE: { min: 5, max: 40 },
  // secrets
  PASSWORD: { min: 8, max: 64 },
  // user
  EMAIL: { min: 5, max: 255 },
  NAME: { min: 1, max: 40 },
};

// ===== VALIDATION CHAINS =====
export const validateFirstLastName = (fieldName, constraintsObj) => {
  const formatted = fieldName === 'firstName' ? 'First name' : 'Last name';
  return body(fieldName)
    .trim()
    .notEmpty()
    .withMessage(`${formatted} requires at least one non-whitespace character.`)
    .bail()

    .isLength(constraintsObj)
    .withMessage(
      `${formatted}'s length must be between ${constraintsObj.min} to ${constraintsObj.max} characters inclusive.`,
    )
    .bail()

    .isAlpha('en-US', { ignore: ' -' })
    .withMessage(`${formatted} should only contain letters.`);
};

export const validateMessage = (fieldName, constraintsObj) => {
  const formatted = fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
  return body(fieldName)
    .trim()
    .notEmpty()
    .withMessage(`${formatted} requires at least one non-whitespace character.`)
    .bail()

    .isLength(constraintsObj)
    .withMessage(
      `${formatted}'s length must be between ${constraintsObj.min} and ${constraintsObj.max} characters inclusive.`,
    );
};
