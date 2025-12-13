"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../../../Config/db");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const signupUser = async (name, email, password, phone, role) => {
    const existingUser = await db_1.pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
        throw new Error("Email already in use.");
    }
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        throw new Error("Invalid phone number format.");
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const validRoles = ["admin", "customer"];
    if (!validRoles.includes(role)) {
        throw new Error("Invalid role. Allowed roles are: 'admin', 'customer'.");
    }
    const result = await db_1.pool.query(`INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`, [name, email, hashedPassword, phone, role]);
    return result.rows[0];
};
const signinUser = async (email, password) => {
    const userResult = await db_1.pool.query("SELECT * FROM users WHERE email = $1", [
        email,
    ]);
    if (userResult.rows.length === 0) {
        throw new Error("User not found");
    }
    const user = userResult.rows[0];
    const isMatch = await bcryptjs_1.default.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid password");
    }
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new Error("JWT secret is not defined in environment variables.");
    }
    const token = jsonwebtoken_1.default.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, jwtSecret, { expiresIn: "30d" });
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};
exports.authServices = {
    signupUser,
    signinUser,
};
