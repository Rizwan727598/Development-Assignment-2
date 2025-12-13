import { config } from "dotenv";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "jsonwebtoken";

config();

const auth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token) {
        return res
          .status(401)
          .json({ success: false, message: "You are not authorized!" });
      }

      try {
        const decoded = jwt.verify(
          token,
          process.env.JWT_SECRET as string
        ) as JwtPayload;
        req.user = decoded;

        if (roles.length && !roles.includes(decoded.role)) {
          return res.status(403).json({
            success: false,
            message:
              "Unauthorized! You do not have permission to access this resource.",
          });
        }

        next();
      } catch (err) {
        return res.status(401).json({
          success: false,
          message: "Invalid or expired token.",
        });
      }
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: err.message || "Internal server error.",
      });
    }
  };
};

export default auth;
