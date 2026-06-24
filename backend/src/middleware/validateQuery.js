import { AppError } from '../utils/AppError.js';

export function validateQuery(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const message = result.error.issues.map((e) => e.message).join(', ');
      return next(new AppError(message, 400));
    }
    req.validatedQuery = result.data;
    next();
  };
}
