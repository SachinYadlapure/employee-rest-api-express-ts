import { body, ValidationChain } from 'express-validator';

/**
 * Validation middleware for employee creation (POST)
 */
export const validateEmployeeCreation = (): ValidationChain[] => {
  return [
    body('name')
      .isString()
      .notEmpty()
      .withMessage('Name is required and must be a string'),

    body('email')
      .isEmail()
      .withMessage('Valid email is required'),

    body('position')
      .isString()
      .notEmpty()
      .withMessage('Position is required'),

    body('department')
      .isString()
      .notEmpty()
      .withMessage('Department is required'),

    body('salary')
      .isFloat({ gt: 0 })
      .withMessage('Salary must be greater than 0'),
  ];
};

/**
 * Validation middleware for employee update (PUT)
 */
export const validateEmployeeUpdate = (): ValidationChain[] => {
  return [
    body('name')
      .optional()
      .isString()
      .withMessage('Name must be a string'),

    body('email')
      .optional()
      .isEmail()
      .withMessage('Email must be valid'),

    body('position')
      .optional()
      .isString()
      .withMessage('Position must be a string'),

    body('department')
      .optional()
      .isString()
      .withMessage('Department must be a string'),

    body('salary')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Salary must be greater than 0'),
  ];
};
