"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const auth_1 = __importDefault(require("../../Config/middleware/auth"));
const logger_1 = __importDefault(require("../../Config/middleware/logger"));
const router = express_1.default.Router();
router.get("/", logger_1.default, (0, auth_1.default)("admin"), user_controller_1.userControllers.getUser);
// router.post("/users", userControllers.createUser);
router.put("/:id", logger_1.default, (0, auth_1.default)("admin", "customer"), user_controller_1.userControllers.updateUser);
router.delete("/:id", logger_1.default, (0, auth_1.default)("admin"), user_controller_1.userControllers.deleteUser);
router.get("/:id", user_controller_1.userControllers.getSingleUser);
exports.userRoutes = router;
