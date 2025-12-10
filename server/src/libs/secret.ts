import { config } from "dotenv";
config();

export const SITE_NAME = "Nirjhor";

export const PORT = process.env.PORT || 5000;
export const DB_URL = process.env.DB_URL;
export const BASE_URL = process.env.BASE_URL;
export const API_URL = process.env.API_URL;
export const jwtAccessKey = process.env.JWT_ACCESS_TOKEN;
export const jwtRefreshKey = process.env.JWT_REFRESH_TOKEN;

export const SMTP_USER = process.env.SMTP_USER;
export const SMTP_PASS = process.env.SMTP_PASS;
export const SMTP_NOREPLY = process.env.SMTP_NOREPLY;
export const SMTP_CUSTOMER = process.env.SMTP_CUSTOMER;
export const NIRJHOR_LOGO = process.env.NIRJHOR_LOGO;

export const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET