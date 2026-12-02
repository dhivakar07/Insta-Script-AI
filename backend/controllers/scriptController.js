import mongoose from 'mongoose';
import Script from '../models/Script.js';
import User from '../models/User.js';
import { generateReelScript } from '../services/geminiService.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

function serialize(script) {
  return {
    id: script._id,
    userId: script.userId,
    topic: script.topic,
    category: script.category,
    language: script.language,
    tone: script.tone,
    duration: script.duration,
    audience: script.audience,
    keywords: script.keywords,
    hook: script.hook,
    introduction: script.introduction,
    mainScript: script.mainScript,
    ending: script.ending,
    cta: script.cta,
    script: script.script,
    caption: script.caption,
    hashtags: script.hashtags,
    isSaved: script.isSaved,
    createdAt: script.createdAt,
  };
}

export const generateScript = asyncHandler(async (req, res) => {
  const { topic, category, language, tone, duration, audience, keywords = '' } = req.body;
  const generated = await generateReelScript({
    topic,
    category,
    language,
    tone,
    duration,
    audience,
    keywords,
  });

  const script = await Script.create({
    userId: req.user._id,
    topic,
    category,
    language,
    tone,
    duration,
    audience,
    keywords,
    ...generated,
    isSaved: false,
  });

  await User.findByIdAndUpdate(req.user._id, { $inc: { generatedCount: 1 } });

  res.status(201).json({ success: true, script: serialize(script) });
});

export const saveScript = asyncHandler(async (req, res) => {
  const { id, ...payload } = req.body;

  if (id) {
    const existing = await Script.findOne({ _id: id, userId: req.user._id });
    if (!existing) throw new ApiError(404, 'Script not found.');
    existing.isSaved = true;
    await existing.save();
    return res.json({ success: true, script: serialize(existing) });
  }

  const required = ['topic', 'category', 'language', 'tone', 'duration', 'audience', 'hook', 'script', 'caption'];
  for (const field of required) {
    if (!payload[field]) throw new ApiError(400, `${field} is required to save a script.`);
  }

  const script = await Script.create({
    userId: req.user._id,
    topic: payload.topic,
    category: payload.category,
    language: payload.language,
    tone: payload.tone,
    duration: payload.duration,
    audience: payload.audience,
    keywords: payload.keywords || '',
    hook: payload.hook,
    introduction: payload.introduction || '',
    mainScript: payload.mainScript || '',
    ending: payload.ending || '',
    cta: payload.cta || '',
    script: payload.script,
    caption: payload.caption,
    hashtags: payload.hashtags || [],
    isSaved: true,
  });

  res.status(201).json({ success: true, script: serialize(script) });
});

export const getHistory = asyncHandler(async (req, res) => {
  const savedOnly = req.query.saved === 'true';
  const filter = { userId: req.user._id };
  if (savedOnly) filter.isSaved = true;

  const scripts = await Script.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, scripts: scripts.map(serialize) });
});

export const getStats = asyncHandler(async (req, res) => {
  const [savedCount, recent] = await Promise.all([
    Script.countDocuments({ userId: req.user._id, isSaved: true }),
    Script.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(6),
  ]);

  const user = await User.findById(req.user._id);
  res.json({
    success: true,
    stats: {
      generatedCount: user.generatedCount,
      savedCount,
      recent: recent.map(serialize),
    },
  });
});

export const getScript = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid script id.');
  }
  const script = await Script.findOne({ _id: req.params.id, userId: req.user._id });
  if (!script) throw new ApiError(404, 'Script not found.');
  res.json({ success: true, script: serialize(script) });
});

export const deleteScript = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid script id.');
  }
  const script = await Script.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!script) throw new ApiError(404, 'Script not found.');
  res.json({ success: true, message: 'Script deleted.' });
});
