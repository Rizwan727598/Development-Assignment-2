"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const db_1 = require("../../Config/db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const validateRole = (role) => {
    return role === "admin" || role === "customer";
};
const validatePhone = (phone) => {
    const regex = /^\+?[1-9]\d{1,14}$/;
    return regex.test(phone);
};
const createUser = async (payload) => {
    const { name, role, email, password, phone } = payload;
    if (!validateRole(role)) {
        throw new Error("Invalid role. Must be 'admin' or 'customer'");
    }
    if (!validatePhone(phone)) {
        throw new Error("Invalid phone number format");
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const result = await db_1.pool.query(`INSERT INTO users(name, role, email, password, phone) VALUES($1, $2, $3, $4, $5) RETURNING *`, [name, role, email, hashedPassword, phone]);
    return result.rows[0];
};
const getUser = async () => {
    const result = await db_1.pool.query("SELECT * FROM users");
    return result;
};
const getSingleUser = async (id) => {
    const result = await db_1.pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
    return result;
};
const updateUser = async (name, email, phone, role, id) => {
    // Validate role and phone
    if (!validateRole(role)) {
        throw new Error("Invalid role. Must be 'admin' or 'customer'");
    }
    if (phone && !validatePhone(phone)) {
        throw new Error("Invalid phone number format");
    }
    const result = await db_1.pool.query(`UPDATE users SET name=$1, email=$2, phone=$3, role=$4 WHERE id=$5 RETURNING *`, [name, email, phone, role, id]);
    return result.rows[0];
};
const checkUserActiveBookings = async (userId) => {
    const result = await db_1.pool.query("SELECT * FROM bookings WHERE customer_id = $1 AND status = 'active'", [userId]);
    return result.rows.length > 0;
};
const deleteUser = async (id) => {
    const hasActiveBookings = await checkUserActiveBookings(id);
    if (hasActiveBookings) {
        throw new Error("User cannot be deleted because they have active bookings.");
    }
    const result = await db_1.pool.query(`DELETE FROM users WHERE id = $1 RETURNING *`, [id]);
    return result.rows[0];
};
exports.userServices = {
    createUser,
    getUser,
    getSingleUser,
    updateUser,
    deleteUser,
};
