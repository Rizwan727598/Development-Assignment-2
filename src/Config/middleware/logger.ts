import { NextFunction, Request, Response } from "express";

// Simple logger middleware to log the request method and path
const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next(); // Proceed to the next middleware or route handler
};

export default logger;
