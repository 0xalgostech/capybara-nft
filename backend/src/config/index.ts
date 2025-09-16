import dotenv from "dotenv";
dotenv.config();

export const mongoURI = "mongodb://localhost:27017/db_auth";
export const secretOrKey = process.env.TOKEN_SECRET;
