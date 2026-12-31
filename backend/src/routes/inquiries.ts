import { Router } from 'express';
import { HttpError } from '../middleware/errors.js';
import { validateInquiry } from '../lib/validateInquiry.js';

export const inquiriesRouter = Router();

/**
 * Accepts a contact/enquiry from the frontend.
 * Storage and email delivery are intentionally not wired here: the inquiry is
 * logged and acknowledged. Connect a database or mail provider in this handler.
 */
inquiriesRouter.post('/', (req, res, next) => {
  try {
    const result = validateInquiry(req.body);
    if (!result.ok) {
      throw new HttpError(422, 'Validation failed', result.errors);
    }

    const reference = `INQ-${Date.now().toString(36).toUpperCase()}`;
    console.info(`[inquiry ${reference}]`, { ...result.value, message: '[redacted in logs]' });

    res.status(201).json({
      reference,
      message: 'Thank you. Our team will get back to you shortly.',
    });
  } catch (err) {
    next(err);
  }
});
