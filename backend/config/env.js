import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGO_URI', 'JWT_SECRET', 'GEMINI_API_KEY'];

export function loadEnv() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) {
    console.warn(
      `Missing environment variables: ${missing.join(', ')}. Copy backend/.env.example to backend/.env and fill in the values.`
    );
  }

  return {
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI || "",
    jwtSecret: process.env.JWT_SECRET || "dev-only-change-me",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
    geminiApiKey: process.env.GEMINI_API_KEY || "",
    geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
    nodeEnv: process.env.NODE_ENV || "development",
  };
}

export const env = loadEnv();
