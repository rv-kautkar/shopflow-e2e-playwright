import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL || 'https://www.saucedemo.com',
  STANDARD_USER: process.env.STANDARD_USER || 'standard_user',
  LOCKED_OUT_USER: process.env.LOCKED_OUT_USER || 'locked_out_user',
  DEMO_PASSWORD: process.env.DEMO_PASSWORD || 'secret_sauce',
  HEADLESS: process.env.HEADLESS !== 'false',
};
