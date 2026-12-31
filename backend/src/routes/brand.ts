import { Router } from 'express';
import { COMPANY } from '../config/company.js';

export const brandRouter = Router();

brandRouter.get('/company', (_req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json(COMPANY);
});
