import { runInference } from '../services/ai.service.js';
import { HttpStatus } from '../constants/httpStatus.js';

export async function inference(req, res, next) {
  try {
    const result = await runInference(
      req.body,
      req.user._id.toString(),
      req.requestId
    );
    res.status(HttpStatus.OK).json(result);
  } catch (err) {
    next(err);
  }
}
