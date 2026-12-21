import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './configue/db.js';


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Test Route
app.get('/', (req, res) => {
    res.send('Todo API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});