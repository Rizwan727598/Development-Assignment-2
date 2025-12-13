"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const node_cron_1 = __importDefault(require("node-cron"));
const booking_service_1 = require("./Modules/booking/booking.service");
const port = process.env.PORT || 5000; // Correct way to access environment variable
node_cron_1.default.schedule("0 * * * *", () => {
    console.log("Running Auto-Return Job...");
    booking_service_1.bookingServices.autoReturnBookings();
});
app_1.default.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
