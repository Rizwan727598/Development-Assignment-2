"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userControllers = exports.validatePhone = void 0;
const user_service_1 = require("./user.service");
const validatePhone = (phone) => {
    const regex = /^\+?[1-9]\d{1,14}$/;
    return regex.test(phone);
};
exports.validatePhone = validatePhone;
const validateRole = (role) => {
    return role === "admin" || role === "customer";
};
const createUser = async (req, res) => {
    const { name, role, email, password, phone } = req.body;
    if (!(0, exports.validatePhone)(phone)) {
        return res.status(400).json({
            success: false,
            message: "Invalid phone number format",
        });
    }
    if (!validateRole(role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid role. Must be 'admin' or 'customer'",
        });
    }
    try {
        const result = await user_service_1.userServices.createUser({
            name,
            role,
            email,
            password,
            phone,
        });
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while creating the user",
        });
    }
};
// Get all users
const getUser = async (req, res) => {
    try {
        const result = await user_service_1.userServices.getUser();
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: result.rows,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while fetching users",
        });
    }
};
// Get a single user by ID
const getSingleUser = async (req, res) => {
    try {
        const result = await user_service_1.userServices.getSingleUser(req.params.id);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: result.rows[0],
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while fetching the user",
        });
    }
};
// Update user details
const updateUser = async (req, res) => {
    const { name, email, phone, role } = req.body;
    const { id } = req.params;
    if (phone && !(0, exports.validatePhone)(phone)) {
        return res.status(400).json({
            success: false,
            message: "Invalid phone number format",
        });
    }
    if (role && !validateRole(role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid role. Must be 'admin' or 'customer'",
        });
    }
    try {
        const result = await user_service_1.userServices.updateUser(name, email, phone, role, id);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while updating the user",
        });
    }
};
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await user_service_1.userServices.deleteUser(id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while deleting the user",
        });
    }
};
exports.userControllers = {
    createUser,
    getUser,
    getSingleUser,
    updateUser,
    deleteUser,
};
