import { cleanEnv, str, port, num } from 'envalid';

const validateEnv = () => {
  return cleanEnv(process.env, {
    PORT: port({ default: 4444 }),
    DATABASE_URL: str(),
    DATABASE_SEED_NUMBER: num({ default: 5 }),
    SESSION_SECRET: str(),
    SALT_ROUNDS: num({ default: 10 }),
    FRONTEND_URL: str(),
    OPENAI_API_KEY: str(),
    IMGBB_API_KEY: str({ default: '' }),
  });
};

export const env = validateEnv();

export default validateEnv;
