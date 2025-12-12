import { Router } from "express";
import { bookingControllers } from "./booking.controller";
import auth from "../../Config/middleware/auth";

const router = Router();

router.post("/", auth("customer"), bookingControllers.createBooking);

router.get("/", auth("customer", "admin"), bookingControllers.getBookings);

router.put(
  "/:bookingId/cancel",
  auth("customer", "admin"),
  bookingControllers.cancelBooking
);

router.put(
  "/:bookingId/returned",
  auth("admin"),
  bookingControllers.returnBooking
);

export const bookingRoutes = router;
