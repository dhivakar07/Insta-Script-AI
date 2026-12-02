import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

function signToken(id) {
  return jwt.sign({ id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

function userPayload(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    generatedCount: user.generatedCount,
    settings: user.settings,
    createdAt: user.createdAt,
  };
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    throw new ApiError(400, 'An account with this email already exists.');
  }

  const user = await User.create({ name, email, password });
  res.status(201).json({
    success: true,
    token: signToken(user._id),
    user: userPayload(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  res.json({
    success: true,
    token: signToken(user._id),
    user: userPayload(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: userPayload(req.user) });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const { name, defaultLanguage, defaultTone, defaultDuration, defaultAudience } = req.body;
  if (name) req.user.name = name;
  req.user.settings = {
    ...req.user.settings,
    ...(defaultLanguage && { defaultLanguage }),
    ...(defaultTone && { defaultTone }),
    ...(defaultDuration && { defaultDuration }),
    ...(defaultAudience && { defaultAudience }),
  };
  await req.user.save();
  res.json({ success: true, user: userPayload(req.user) });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.matchPassword(currentPassword))) {
    throw new ApiError(400, 'Current password is incorrect.');
  }
  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: 'Password updated.' });
});
