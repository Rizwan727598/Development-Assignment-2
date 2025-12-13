"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.join(process.cwd(), ".env") });
if (!process.env.CONNECTION_STR ||
    !process.env.PORT ||
    !process.env.JWT_SECRET) {
    throw new Error("Missing required environment variables");
}
const config = {
    connection_str: process.env.CONNECTION_STR,
    port: process.env.PORT,
    jwtSecret: process.env.JWT_SECRET,
};
exports.default = config;
