import dotenv from "dotenv";
dotenv.config();

if (!process.env.JWT_PASSWORD) {
  throw new Error("JWT_PASSWORD missing");
}

export const JWT_PASSWORD = process.env.JWT_PASSWORD;

if(!process.env.DB_CONNECT){
    throw new Error("DB_CONNECT missing");
}

export const DB_CONNECT = process.env.DB_CONNECT;

if(!process.env.FRONTEND_URL){
  throw new Error("Frontend Url missing");
}

export const FRONTEND_URL = process.env.FRONTEND_URL ;

if(!process.env.BACKEND_URL){
  throw new Error("BACKEND_URL missing");
}

export const BACKEND_URL = process.env.BACKEND_URL ;

if(!process.env.GOOGLE_CLIENT_ID){
  throw new Error("Client_id missing");
}
export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

if(!process.env.GOOGLE_CLIENT_SECRET){
  throw new Error("Client_Secret missing");
}
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET

if(!process.env.CLOUDINARY_CLOUD_NAME){
  throw new Error("CLOUDINARY_CLOUD_NAME missing");
}
export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME

if(!process.env.CLOUDINARY_API_KEY){
  throw new Error("CLOUDINARY_API_KEY missing");
}
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY

if(!process.env.CLOUDINARY_API_SECRET){
  throw new Error("CLOUDINARY_API_SECRET missing");
}
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET

if(!process.env.NODE_ENV){
  throw new Error("NODE_ENV missing");
}
export const NODE_ENV = process.env.NODE_ENV

if(!process.env.RESEND_API_KEY){
  throw new Error("RESEND_API_KEY missing");
}
export const RESEND_API_KEY = process.env.RESEND_API_KEY

if(!process.env.EMAIL_FROM){
  throw new Error("EMAIL_FROM missing");
}
export const EMAIL_FROM = process.env.EMAIL_FROM