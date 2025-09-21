import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT;
export const MONGO_URI = process.env.MONGO_URI ;
export const SESSION_SECRET = process.env.SESSION_SECRET;
export const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

export const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
export const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;

export const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID;
export const LINKEDIN_CLIENT_SECRET = process.env.LINKEDIN_CLIENT_SECRET;

export const INSTAGRAM_CLIENT_ID = process.env.INSTAGRAM_CLIENT_ID;
export const INSTAGRAM_CLIENT_SECRET = process.env.INSTAGRAM_CLIENT_SECRET;


export const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL;
export const LINKEDIN_CALLBACK_URL = process.env.LINKEDIN_CALLBACK_URL;
export const GITHUB_CALLBACK_URL = process.env.GITHUB_CALLBACK_URL;
export const INSTAGRAM_CALLBACK_URL = process.env.INSTAGRAM_CALLBACK_URL;
