import Todo from "../models/Todo.js";
import TaskActivity from "../models/TaskActivity.js";

// CREATE TODO
export const createTodo = async (req, res) => {
    try {

        // 1. Get task details from request body
        const {
            title,
            description,
            priority,
            category,
            dueDate
        } = req.body;

        // 2. Validate title
        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        // 3. Create new task
        const newTodo = new Todo({
            user: req.user.id,
            title: title.trim(),
            description,
            priority,
            category,
            dueDate
        });

        // 4. Save task in MongoDB
        await newTodo.save();

        // 5. Record activity
        await TaskActivity.create({
            user: req.user.id,
            todo: newTodo._id,
            taskTitle: newTodo.title,
            action: "created",
            description: "Created a new task"
        });

        // 6. Send response
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            todo: newTodo
        });

    } catch (error) {

        console.error("Create Todo Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};

// GET ALL TODOS
export const getAllTodos = async (req, res) => {
    try {

        // 1. Find tasks belonging to logged-in user
        const todos = await Todo.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        // 2. Send response
        return res.status(200).json({
            success: true,
            totalTodos: todos.length,
            todos
        });

    } catch (error) {

        console.error("Get Todos Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};

export const getSingleTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findOne({
            _id: id,
            user: req.user.id
        });

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            todo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            status,
            priority,
            category,
            dueDate
        } = req.body;

        const updatedTodo = await Todo.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            {
                $set: {
                    title,
                    description,
                    status,
                    priority,
                    category,
                    dueDate
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            todo: updatedTodo
        });

    } catch (error) {
        if (error.name === "ValidationError" ||
            error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTodo = await Todo.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!deletedTodo) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};