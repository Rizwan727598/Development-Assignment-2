import { config } from "dotenv";
import app from "./app";
import cron from "node-cron";
import { bookingServices } from "./Modules/booking/booking.service";

const port = process.env.PORT || 5000; // Correct way to access environment variable
cron.schedule("0 * * * *", () => {
  console.log("Running Auto-Return Job...");
  bookingServices.autoReturnBookings();
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
