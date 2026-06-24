import {
  listScansForUser,
  getScanForUser,
  createScanForUser,
} from '../services/scan.service.js';
import { HttpStatus } from '../constants/httpStatus.js';

export async function listScans(req, res, next) {
  try {
    const data = await listScansForUser(req.user._id, req.validatedQuery);
    res.status(HttpStatus.OK).json(data);
  } catch (err) {
    next(err);
  }
}

export async function getScan(req, res, next) {
  try {
    const data = await getScanForUser(req.user._id, req.params.id);
    res.status(HttpStatus.OK).json(data);
  } catch (err) {
    next(err);
  }
}

export async function createScan(req, res, next) {
  try {
    const payload = {
      ...req.body,
      scannedAt: req.body.scannedAt ? new Date(req.body.scannedAt) : undefined,
    };
    const data = await createScanForUser(req.user._id, payload);
    res.status(HttpStatus.CREATED).json(data);
  } catch (err) {
    next(err);
  }
}
