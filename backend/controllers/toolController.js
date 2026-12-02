import {
  generateCaptions,
  generateHashtags,
  generateHooks,
  generateIdeas,
  rewriteScript,
  shortenScript,
  translateScript,
} from '../services/geminiService.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const hooks = asyncHandler(async (req, res) => {
  const items = await generateHooks(req.body);
  res.json({ success: true, hooks: items });
});

export const captions = asyncHandler(async (req, res) => {
  const items = await generateCaptions(req.body);
  res.json({ success: true, captions: items });
});

export const hashtags = asyncHandler(async (req, res) => {
  const items = await generateHashtags(req.body);
  res.json({ success: true, hashtags: items });
});

export const rewrite = asyncHandler(async (req, res) => {
  const result = await rewriteScript(req.body);
  res.json({ success: true, result });
});

export const shorten = asyncHandler(async (req, res) => {
  const result = await shortenScript(req.body);
  res.json({ success: true, result });
});

export const ideas = asyncHandler(async (req, res) => {
  const items = await generateIdeas(req.body);
  res.json({ success: true, ideas: items });
});

export const translate = asyncHandler(async (req, res) => {
  const result = await translateScript(req.body);
  res.json({ success: true, result });
});
