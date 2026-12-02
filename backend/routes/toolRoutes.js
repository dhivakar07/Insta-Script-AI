import { Router } from 'express';
import { body } from 'express-validator';
import {
  captions,
  hashtags,
  hooks,
  ideas,
  rewrite,
  shorten,
  translate,
} from '../controllers/toolController.js';
import { protect } from '../middleware/auth.js';
import { generateLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect, generateLimiter);

router.post(
  '/hooks',
  [body('topic').trim().isLength({ min: 3 }).withMessage('Topic is required.')],
  validate,
  hooks
);

router.post(
  '/captions',
  [body('topic').trim().isLength({ min: 3 }).withMessage('Topic is required.')],
  validate,
  captions
);

router.post(
  '/hashtags',
  [body('topic').trim().isLength({ min: 3 }).withMessage('Topic is required.')],
  validate,
  hashtags
);

router.post(
  '/rewrite',
  [
    body('script').trim().isLength({ min: 20 }).withMessage('Paste a script to rewrite.'),
    body('tone').notEmpty().withMessage('Tone is required.'),
  ],
  validate,
  rewrite
);

router.post(
  '/shorten',
  [body('script').trim().isLength({ min: 20 }).withMessage('Paste a script to shorten.')],
  validate,
  shorten
);

router.post(
  '/ideas',
  [body('topic').trim().isLength({ min: 3 }).withMessage('Topic or niche is required.')],
  validate,
  ideas
);

router.post(
  '/translate',
  [
    body('targetLanguage').notEmpty().withMessage('Target language is required.'),
    body('script').optional().isString(),
    body('hook').optional().isString(),
  ],
  validate,
  translate
);

export default router;
