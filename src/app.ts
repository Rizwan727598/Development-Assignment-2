import express, { Request, Response, NextFunction } from "express";
import auth from "./middleware/auth";
import { vehicleRoutes } from "./Modules/vehicle/vehicle.routes";
// import { authRoutes } from "./Modules/user/auth/auth.routes";
import logger from "./middleware/logger";
import { userRoutes } from "./Modules/user/user.routes";
import { bookingRoutes } from "./Modules/booking/booking.routes";
import initDb from "./Config/db";
import { authRoutes } from "./Modules/auth/auth.routes";

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

initDb();

// 👉 Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Vehicle Rental System API 🚗",
    docs: "/api/v1",
  });
});

app.use(logger);

app.use("/v1/auth", authRoutes);
// app.use("/v1/users", userRoutes);

// app.get("/v1/users", userRoutes);
app.use("/v1/users", userRoutes);

app.use("/v1/vehicles", vehicleRoutes);
app.use("/v1/bookings", bookingRoutes);

app.use((req: Request, res: Response) => {
  res
    .status(404)
    .json({ success: false, message: "Route not found", path: req.path });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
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

export default app;
