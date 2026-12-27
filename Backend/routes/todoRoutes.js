import express from "express";
import { createTodo, deleteTodo, getAllTodos, getSingleTodo, updateTodo } from "../controllers/todoController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const todoRouter = express.Router();

// Protected create task API
todoRouter.post("/", authMiddleware, createTodo);
// GET ALL TASKS
todoRouter.get("/", authMiddleware, getAllTodos);
todoRouter.get("/:id", authMiddleware, getSingleTodo);
todoRouter.patch("/:id", authMiddleware, updateTodo);
todoRouter.delete("/:id", authMiddleware, deleteTodo);

export default todoRouter;
