import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './configue/db.js';
import authRouter from './routes/authRoutes.js';
import testRouter from './routes/testRoutes.js';
import todoRouter from './routes/todoRoutes.js';


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Test Route
app.use("/api/test", testRouter);
app.use("/api/todos", todoRouter);
app.use("/api/auth", authRouter)
app.get('/', (req, res) => {
    res.send('Todo API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});