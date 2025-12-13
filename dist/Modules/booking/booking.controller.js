"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingControllers = void 0;
const booking_service_1 = require("./booking.service");
const validations_1 = require("../common/validations");
const createBooking = async (req, res) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = req.body;
    if (!customer_id || !vehicle_id || !rent_start_date || !rent_end_date) {
        return res.status(400).json({
            success: false,
            message: "Customer ID, vehicle ID, start date, and end date are required.",
        });
    }
    try {
        if (!(0, validations_1.validateDateRange)(rent_start_date, rent_end_date)) {
            return res.status(400).json({
                success: false,
                message: "Rent end date must be after rent start date.",
            });
        }
        const booking = await booking_service_1.bookingServices.createBooking({
            customer_id,
            vehicle_id,
            rent_start_date,
            rent_end_date,
        });
        return res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: booking,
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || "An error occurred while creating the booking",
        });
    }
};
const getBookings = async (req, res) => {
    const userRole = req.user?.role;
    const userId = req.user?.id;
    try {
        const bookings = await booking_service_1.bookingServices.getBookings(userRole, userId);
        return res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: bookings,
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || "An error occurred while retrieving bookings",
        });
    }
};
const cancelBooking = async (req, res) => {
    const { bookingId } = req.params;
    const userId = req.user?.id;
    try {
        const booking = await booking_service_1.bookingServices.cancelBooking(parseInt(bookingId), userId);
        return res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: booking,
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || "An error occurred while canceling the booking",
        });
    }
};
const returnBooking = async (req, res) => {
    const { bookingId } = req.params;
    const userRole = req.user?.role;
    if (userRole !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Only admins can mark a booking as returned.",
        });
    }
    try {
        const booking = await booking_service_1.bookingServices.returnBooking(parseInt(bookingId));
        return res.status(200).json({
            success: true,
            message: "Booking marked as returned successfully",
            data: booking,
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message ||
                "An error occurred while marking the booking as returned",
        });
    }
};
exports.bookingControllers = {
    createBooking,
    getBookings,
    cancelBooking,
    returnBooking,
};
