"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleServices = void 0;
const db_1 = require("../../Config/db");
const createVehicle = async (payload) => {
    const { vehicle_name, type, registration_number, daily_rent_price } = payload;
    if (!vehicle_name || !type || !registration_number || !daily_rent_price) {
        throw new Error("All fields are required for creating a vehicle.");
    }
    const result = await db_1.pool.query(`INSERT INTO vehicles (vehicle_name, type, registration_number, daily_rent_price, availability_status) 
     VALUES ($1, $2, $3, $4, 'available') RETURNING *`, [vehicle_name, type, registration_number, daily_rent_price]);
    return result.rows[0];
};
const getVehicles = async () => {
    const result = await db_1.pool.query("SELECT * FROM vehicles");
    return result.rows;
};
const getSingleVehicle = async (id) => {
    const result = await db_1.pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);
    return result.rows[0];
};
const updateVehicle = async (id, payload) => {
    const { vehicle_name, type, daily_rent_price, availability_status } = payload;
    if (availability_status &&
        !["available", "booked"].includes(availability_status)) {
        throw new Error("Invalid availability status. Must be 'available' or 'booked'.");
    }
    const result = await db_1.pool.query(`UPDATE vehicles 
     SET vehicle_name = COALESCE($1, vehicle_name), 
         type = COALESCE($2, type),
         daily_rent_price = COALESCE($3, daily_rent_price),
         availability_status = COALESCE($4, availability_status)
     WHERE id = $5
     RETURNING *`, [vehicle_name, type, daily_rent_price, availability_status, id]);
    return result.rows[0];
};
// Delete a vehicle
const deleteVehicle = async (id) => {
    const result = await db_1.pool.query("DELETE FROM vehicles WHERE id = $1 RETURNING *", [id]);
    return result.rows[0];
};
exports.vehicleServices = {
    createVehicle,
    getVehicles,
    getSingleVehicle,
    updateVehicle,
    deleteVehicle,
};
