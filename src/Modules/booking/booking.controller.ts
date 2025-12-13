import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { validateDateRange } from "../../utils/validations";

// Create a booking
const createBooking = async (req: Request, res: Response) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = req.body;

  if (!customer_id || !vehicle_id || !rent_start_date || !rent_end_date) {
    return res.status(400).json({
      success: false,
      message:
        "Customer ID, vehicle ID, start date, and end date are required.",
    });
  }

  try {
    if (!validateDateRange(rent_start_date, rent_end_date)) {
      return res.status(400).json({
        success: false,
        message: "Rent end date must be after rent start date.",
      });
    }

    const booking = await bookingServices.createBooking({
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
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "An error occurred while creating the booking",
    });
  }
};

// Get all bookings
const getBookings = async (req: Request, res: Response) => {
  const userRole = req.user?.role;
  const userId = req.user?.id;

  try {
    const bookings = await bookingServices.getBookings(userRole, userId);

    return res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: bookings,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "An error occurred while retrieving bookings",
    });
  }
};

const cancelBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params;
  const userId = req.user?.id;

  try {
    const booking = await bookingServices.cancelBooking(
      parseInt(bookingId as string),
      userId
    );

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "An error occurred while canceling the booking",
    });
  }
};

const returnBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params;
  const userRole = req.user?.role;

  if (userRole !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Only admins can mark a booking as returned.",
    });
  }

  try {
    const booking = await bookingServices.returnBooking(
      parseInt(bookingId as string)
    );

    return res.status(200).json({
      success: true,
      message: "Booking marked as returned successfully",
      data: booking,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message:
        err.message ||
        "An error occurred while marking the booking as returned",
    });
  }
};

export const bookingControllers = {
  createBooking,
  getBookings,
  cancelBooking,
  returnBooking,
};
