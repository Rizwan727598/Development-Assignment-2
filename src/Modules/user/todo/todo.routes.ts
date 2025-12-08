// src/Modules/todo/todo.routes.ts
import express from "express";
import { todoControllers } from "./todo.controller.ts";

const router = express.Router();

router.post("/", todoControllers.createTodo);

router.get("/", todoControllers.getTodos);

router.delete("/:id", todoControllers.deleteTodo);

export const todoRoutes = router;
