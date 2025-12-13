"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingServices = void 0;
const db_1 = require("../../Config/db");
const createBooking = async (payload) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;
    const vehicleResult = await db_1.pool.query(`SELECT * FROM vehicles WHERE id = $1 AND availability_status = 'available'`, [vehicle_id]);
    if (vehicleResult.rows.length === 0) {
        throw new Error("Vehicle is not available for the selected dates.");
    }
    const vehicle = vehicleResult.rows[0];
    const daily_rent_price = vehicle.daily_rent_price;
    const startDate = new Date(rent_start_date);
    const endDate = new Date(rent_end_date);
    const timeDifference = endDate.getTime() - startDate.getTime();
    const number_of_days = timeDifference / (1000 * 3600 * 24);
    if (number_of_days <= 0) {
        throw new Error("Rent end date must be after rent start date.");
    }
    const calculated_total_price = daily_rent_price * number_of_days;
    const result = await db_1.pool.query(`INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status) 
     VALUES ($1, $2, $3, $4, $5, 'active') RETURNING *`, [
        customer_id,
        vehicle_id,
        rent_start_date,
        rent_end_date,
        calculated_total_price,
    ]);
    await db_1.pool.query(`UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`, [vehicle_id]);
    return result.rows[0];
};
const getBookings = async (userRole, userId) => {
    if (userRole === "admin") {
        const result = await db_1.pool.query("SELECT * FROM bookings");
        return result.rows;
    }
    else {
        const result = await db_1.pool.query("SELECT * FROM bookings WHERE customer_id = $1", [userId]);
        return result.rows;
    }
};
const cancelBooking = async (bookingId, userId) => {
    const client = await db_1.pool.connect();
    try {
        await client.query("BEGIN");
        const result = await client.query("SELECT * FROM bookings WHERE id = $1", [
            bookingId,
        ]);
        if (result.rows.length === 0) {
            throw new Error("Booking not found.");
        }
        const booking = result.rows[0];
        if (booking.customer_id !== userId) {
            throw new Error("You can only cancel your own bookings.");
        }
        const canceledBooking = await client.query("UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *", [bookingId]);
        await client.query("UPDATE vehicles SET availability_status = 'available' WHERE id = $1", [booking.vehicle_id]);
        await client.query("COMMIT");
        return {
            success: true,
            message: "Booking cancelled successfully",
            data: canceledBooking.rows[0],
        };
    }
    catch (err) {
        await client.query("ROLLBACK");
        throw err;
    }
    finally {
        client.release();
    }
};
const returnBooking = async (bookingId) => {
    const client = await db_1.pool.connect();
    try {
        await client.query("BEGIN");
        const result = await client.query("SELECT * FROM bookings WHERE id = $1", [
            bookingId,
        ]);
        if (result.rows.length === 0) {
            throw new Error("Booking not found.");
        }
        const booking = result.rows[0];
        if (booking.status === "returned") {
            throw new Error("Booking is already returned.");
        }
        // Update booking status
        const updatedBooking = await client.query(`UPDATE bookings SET status = 'returned' WHERE id = $1 RETURNING *`, [bookingId]);
        // Update vehicle availability
        await client.query(`UPDATE vehicles SET availability_status = 'available' WHERE id = $1`, [booking.vehicle_id]);
        await client.query("COMMIT");
        return updatedBooking.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
};
// export const bookingServices = {
//   createBooking,
//   getBookings,
//   cancelBooking,
//   returnBooking,
// };
// // In booking.service.ts
exports.bookingServices = {
    createBooking: async (payload) => { },
    getBookings: async (userRole, userId) => { },
    cancelBooking: async (bookingId, userId) => { },
    returnBooking: async (bookingId) => { },
    autoReturnBookings: async () => { },
};
