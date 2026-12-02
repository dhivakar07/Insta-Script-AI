export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

export function errorHandler(err, req, res, _next) {
  const statusCode = err.code === 11000 ? 400 : err.statusCode || 500;
  const message =
    err.code === 11000
      ? 'An account with this email already exists.'
      : statusCode === 500 && process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : err.message || 'Server error';

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
