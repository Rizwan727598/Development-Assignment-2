"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_service_1 = require("./auth.service");
const signupUser = async (req, res) => {
    const { name, email, password, phone, role } = req.body;
    try {
        const result = await auth_service_1.authServices.signupUser(name, email, password, phone, role);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};
// Signin
const signinUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await auth_service_1.authServices.signinUser(email, password);
        res.status(200).json({
            success: true,
            message: "User login successful",
            data: result,
        });
    }
    catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};
exports.authController = {
    signupUser,
    signinUser,
};
