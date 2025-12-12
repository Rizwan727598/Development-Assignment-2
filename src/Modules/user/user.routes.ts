import express from "express";
import { userControllers } from "./user.controller";
import auth from "../../Config/middleware/auth";
import logger from "../../Config/middleware/logger";

const router = express.Router();
router.get("/", logger, auth("admin"), userControllers.getUser);

// router.post("/users", userControllers.createUser);

router.put(
  "/:id",
  logger,
  auth("admin", "customer"),
  userControllers.updateUser
);

router.delete("/:id", logger, auth("admin"), userControllers.deleteUser);

router.get("/:id", userControllers.getSingleUser);

export const userRoutes = router;
