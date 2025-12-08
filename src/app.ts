import config from "./Config";
import express, { NextFunction, Request, Response } from "express";
import logger from "./Config/middleware/logger";
import { userRoutes } from "./Modules/user/user.routes";
import { pool } from "./Config/db"; // Assuming pool is exported from db file
import { todoRoutes } from "./Modules/user/todo/todo.routes";
import { authRoutes } from "./Modules/user/auth/auth.routes";

const app = express();
const port = config.port;

// Body parser
app.use(express.json());

// logger middleware
app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Next Level Developers!");
});

// Use userRoutes for user-related routes
app.use("/users", userRoutes);

// CRUD operations for users

app.get("/users", userRoutes);

// CRUD operations for todos
app.use("/todos", todoRoutes);
app.use("/auth", authRoutes);
// Route not found handler (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
export default app;
