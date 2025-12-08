import { config } from "dotenv";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "jsonwebtoken";

config(); // Load environment variables

const auth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token) {
        return res.status(401).json({ message: "You are not authorized!" });
      }

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string); // Use process.env.JWT_SECRET
        req.user = decoded;

        if (roles.length && !roles.includes(decoded.role)) {
          return res.status(500).json({
            error: "unauthorized!!!",
          });
        }
        next();
      } catch (err) {
        return res
          .status(401)
          .json({ message: "Invalid token or token expired." });
      }
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };
};

export default auth;
