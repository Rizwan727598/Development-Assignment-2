"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRoutes = void 0;
const express_1 = require("express");
const booking_controller_1 = require("./booking.controller");
const auth_1 = __importDefault(require("../../Config/middleware/auth"));
const router = (0, express_1.Router)();
router.post("/", (0, auth_1.default)("customer"), booking_controller_1.bookingControllers.createBooking);
router.get("/", (0, auth_1.default)("customer", "admin"), booking_controller_1.bookingControllers.getBookings);
router.put("/:bookingId/cancel", (0, auth_1.default)("customer", "admin"), booking_controller_1.bookingControllers.cancelBooking);
router.put("/:bookingId/returned", (0, auth_1.default)("admin"), booking_controller_1.bookingControllers.returnBooking);
exports.bookingRoutes = router;
