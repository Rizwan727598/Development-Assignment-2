import express, { Request, Response } from "express";
import { pool } from "../../Config/db";
import { userControllers } from "./user.controller";
import logger from "../../Config/middleware/logger";
import auth from "../../Config/middleware/auth";

const router = express.Router();

router.get("/users", logger, auth("admin", "user"), userControllers.getUser);

router.post("/", userControllers.createUser);
router.put("/:id", userControllers.updateUser);
router.delete("/:id", userControllers.deleteUser);

router.get("/:id", userControllers.getSingleUser);
export const userRoutes = router;
