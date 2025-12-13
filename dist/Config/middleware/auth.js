"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
(0, dotenv_1.config)();
const auth = (...roles) => {
    return async (req, res, next) => {
        try {
            const token = req.headers.authorization;
            if (!token) {
                return res
                    .status(401)
                    .json({ success: false, message: "You are not authorized!" });
            }
            try {
                const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
                req.user = decoded;
                if (roles.length && !roles.includes(decoded.role)) {
                    return res.status(403).json({
                        success: false,
                        message: "Unauthorized! You do not have permission to access this resource.",
                    });
                }
                next();
            }
            catch (err) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid or expired token.",
                });
            }
        }
        catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message || "Internal server error.",
            });
        }
    };
};
exports.default = auth;
