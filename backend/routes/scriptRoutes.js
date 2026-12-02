import { Router } from 'express';
import { body } from 'express-validator';
import {
  deleteScript,
  generateScript,
  getHistory,
  getScript,
  getStats,
  saveScript,
} from '../controllers/scriptController.js';
import { protect } from '../middleware/auth.js';
import { generateLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

const generateValidators = [
  body('topic').trim().isLength({ min: 3 }).withMessage('Topic is required (min 3 characters).'),
  body('category').notEmpty().withMessage('Category is required.'),
  body('language').notEmpty().withMessage('Language is required.'),
  body('tone').notEmpty().withMessage('Tone is required.'),
  body('duration').notEmpty().withMessage('Video duration is required.'),
  body('audience').notEmpty().withMessage('Target audience is required.'),
  body('keywords').optional().isString(),
];

router.post('/generate', generateLimiter, generateValidators, validate, generateScript);
router.post('/save', saveScript);
router.get('/history', getHistory);
router.get('/stats', getStats);
router.get('/:id', getScript);
router.delete('/:id', deleteScript);

export default router;
