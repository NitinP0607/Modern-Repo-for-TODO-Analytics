import mongoose from "mongoose";

const taskActivitySchema = new mongoose.Schema({
    
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        todo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Todo",
            default: null,
        },

        taskTitle: {
            type: String,
            required: true,
        },

        action: {
            type: String,
            enum: ["created", "updated", "completed", "deleted"],
            required: true,
        },

        description: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const TaskActivity = mongoose.model(
    "TaskActivity",
    taskActivitySchema
);

export default TaskActivity;
