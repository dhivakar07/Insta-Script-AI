import mongoose from 'mongoose';

const scriptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    topic: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    language: { type: String, required: true },
    tone: { type: String, required: true },
    duration: { type: String, required: true },
    audience: { type: String, required: true },
    keywords: { type: String, default: '' },
    hook: { type: String, required: true },
    introduction: { type: String, default: '' },
    mainScript: { type: String, default: '' },
    ending: { type: String, default: '' },
    cta: { type: String, default: '' },
    script: { type: String, required: true },
    caption: { type: String, required: true },
    hashtags: { type: [String], default: [] },
    isSaved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

scriptSchema.index({ userId: 1, createdAt: -1 });
scriptSchema.index({ userId: 1, isSaved: 1 });

const Script = mongoose.model('Script', scriptSchema);
export default Script;
