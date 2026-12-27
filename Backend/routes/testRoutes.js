import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const testRouter = express.Router();

// Protected test route
testRouter.get("/profile", authMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Authentication successful",
        user: req.user
    });

});

export default testRouter;
