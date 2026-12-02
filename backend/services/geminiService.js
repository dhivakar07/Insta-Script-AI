import { GoogleGenAI, Type } from '@google/genai';
import { env } from '../config/env.js';
import { ApiError } from '../middleware/errorHandler.js';

function getClient() {
  if (!env.geminiApiKey) {
    throw new ApiError(500, 'GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({ apiKey: env.geminiApiKey });
}

function parseJson(text) {
  if (!text) {
    throw new ApiError(502, 'The AI returned an empty response. Please try again.');
  }
  const cleaned = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    throw new ApiError(502, 'The AI response could not be parsed. Please regenerate.');
  }
}

async function generateJson(prompt, schema) {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: env.geminiModel,
      contents: prompt,
      config: {
        temperature: 0.9,
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });
    return parseJson(response.text);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    const message = error?.message || 'Gemini request failed';
    throw new ApiError(502, `AI generation failed: ${message}`);
  }
}

const scriptSchema = {
  type: Type.OBJECT,
  properties: {
    hook: { type: Type.STRING },
    introduction: { type: Type.STRING },
    mainScript: { type: Type.STRING },
    ending: { type: Type.STRING },
    cta: { type: Type.STRING },
    caption: { type: Type.STRING },
    hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['hook', 'introduction', 'mainScript', 'ending', 'cta', 'caption', 'hashtags'],
};

export async function generateReelScript(input) {
  const { topic, category, language, tone, duration, audience, keywords } = input;

  const prompt = `You are InstaScript AI, an expert Instagram Reels scriptwriter and social media strategist.

Create a complete Instagram Reels package in ${language} only. Do not mix languages.

Topic: ${topic}
Category: ${category}
Tone: ${tone}
Video duration: ${duration}
Target audience: ${audience}
Keywords to include naturally if possible: ${keywords || 'none'}

Requirements:
- Hook: 1-2 punchy spoken lines that stop the scroll in the first 1-3 seconds.
- Introduction: 2-4 sentences that set context after the hook.
- Main script: spoken lines paced for a ${duration} Reel. Keep it tight, conversational, and scannable. Use short sentences. Include a natural spoken rhythm.
- Ending: a clean wrap-up that feels complete.
- CTA: one clear Instagram-native call to action (follow, comment, save, share, or a specific prompt).
- Caption: Instagram caption with line breaks, 1-2 emojis max, no hashtags inside the caption body.
- Hashtags: 12-18 relevant hashtags without the # prefix in each string if possible, but # prefix is also acceptable. Mix broad and niche tags.

Match the selected tone and category. Make it feel native to Instagram Reels, not a blog post.`;

  const data = await generateJson(prompt, scriptSchema);
  const hashtags = (data.hashtags || []).map((tag) =>
    tag.startsWith('#') ? tag : `#${tag.replace(/\s+/g, '')}`
  );

  const script = [data.hook, data.introduction, data.mainScript, data.ending, data.cta]
    .filter(Boolean)
    .join('\n\n');

  return {
    hook: data.hook,
    introduction: data.introduction,
    mainScript: data.mainScript,
    ending: data.ending,
    cta: data.cta,
    caption: data.caption,
    hashtags,
    script,
  };
}

export async function generateHooks(input) {
  const schema = {
    type: Type.OBJECT,
    properties: {
      hooks: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['hooks'],
  };

  const prompt = `Generate 10 highly engaging Instagram Reel hooks in ${input.language || 'English'}.
Topic: ${input.topic}
Tone: ${input.tone || 'Friendly'}
Audience: ${input.audience || 'General Audience'}
Each hook must be 1-2 sentences, spoken-word style, and designed to stop the scroll. Return exactly 10 unique hooks.`;

  const data = await generateJson(prompt, schema);
  return data.hooks.slice(0, 10);
}

export async function generateCaptions(input) {
  const schema = {
    type: Type.OBJECT,
    properties: {
      captions: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['captions'],
  };

  const prompt = `Write 5 Instagram captions in ${input.language || 'English'} for this Reel topic: ${input.topic}.
Tone: ${input.tone || 'Friendly'}
Category: ${input.category || 'Lifestyle'}
Each caption should be ready to post, include a CTA, use line breaks, and contain no hashtags.`;

  const data = await generateJson(prompt, schema);
  return data.captions;
}

export async function generateHashtags(input) {
  const schema = {
    type: Type.OBJECT,
    properties: {
      hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['hashtags'],
  };

  const prompt = `Generate 20 relevant Instagram hashtags for topic: ${input.topic}.
Category: ${input.category || 'Lifestyle'}
Language market: ${input.language || 'English'}
Mix popular, medium, and niche tags. Return hashtags with #.`;

  const data = await generateJson(prompt, schema);
  return data.hashtags.map((tag) => (tag.startsWith('#') ? tag : `#${tag.replace(/\s+/g, '')}`));
}

export async function rewriteScript(input) {
  const prompt = `Rewrite the following Instagram Reel script in a ${input.tone} tone, in ${input.language || 'English'}.
Keep the same core message. Improve flow for spoken Reels.

Original script:
${input.script}`;

  return generateJson(prompt, scriptSchema);
}

export async function shortenScript(input) {
  const prompt = `Shorten this Instagram Reel script so it comfortably fits a ${input.duration || '15 seconds'} video.
Keep the hook and CTA. Language: ${input.language || 'English'}.

Original script:
${input.script}`;

  return generateJson(prompt, scriptSchema);
}

export async function generateIdeas(input) {
  const schema = {
    type: Type.OBJECT,
    properties: {
      ideas: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            hook: { type: Type.STRING },
            angle: { type: Type.STRING },
          },
          required: ['title', 'hook', 'angle'],
        },
      },
    },
    required: ['ideas'],
  };

  const prompt = `Generate 10 Instagram Reel content ideas in ${input.language || 'English'}.
Niche/topic: ${input.topic}
Category: ${input.category || 'Lifestyle'}
Audience: ${input.audience || 'General Audience'}
Each idea needs a title, a hook, and a short content angle.`;

  const data = await generateJson(prompt, schema);
  return data.ideas.slice(0, 10);
}

export async function translateScript(input) {
  const prompt = `Translate the following Instagram Reel package into ${input.targetLanguage}.
Keep the marketing punch, spoken-word rhythm, and CTA intent. Do not leave source-language phrases.

Hook: ${input.hook || ''}
Introduction: ${input.introduction || ''}
Main script: ${input.mainScript || input.script || ''}
Ending: ${input.ending || ''}
CTA: ${input.cta || ''}
Caption: ${input.caption || ''}`;

  return generateJson(prompt, scriptSchema);
}
