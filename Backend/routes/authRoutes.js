import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const authRouter = express.Router();

// Signup API
authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);

export default authRouter;
