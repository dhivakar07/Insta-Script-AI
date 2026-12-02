import { validationResult } from 'express-validator';
import { ApiError } from './errorHandler.js';

export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array()[0]?.msg || 'Invalid input';
    throw new ApiError(400, message);
  }
  next();
}
