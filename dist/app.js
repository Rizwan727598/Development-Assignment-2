"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const vehicle_routes_1 = require("./Modules/vehicle/vehicle.routes");
const auth_routes_1 = require("./Modules/user/auth/auth.routes");
const logger_1 = __importDefault(require("./Config/middleware/logger"));
const user_routes_1 = require("./Modules/user/user.routes");
const booking_routes_1 = require("./Modules/booking/booking.routes");
const db_1 = __importDefault(require("./Config/db"));
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use(express_1.default.json());
(0, db_1.default)();
// 👉 Root route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the Vehicle Rental System API 🚗",
        docs: "/api/v1",
    });
});
app.use(logger_1.default);
app.use("/v1/auth", auth_routes_1.authRoutes);
// app.use("/v1/users", userRoutes);
// app.get("/v1/users", userRoutes);
app.use("/v1/users", user_routes_1.userRoutes);
app.use("/v1/vehicles", vehicle_routes_1.vehicleRoutes);
app.use("/v1/bookings", booking_routes_1.bookingRoutes);
app.use((req, res) => {
    res
        .status(404)
        .json({ success: false, message: "Route not found", path: req.path });
});
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});
// ---------------- Start Server ----------------
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
exports.default = app;
