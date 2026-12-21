import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({

    // Task owner
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Task title
    title: {
        type: String,
        required: true,
        trim: true
    },

    // Task description
    description: {
        type: String,
        default: '',
        trim: true
    },

    // Task status
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending'
    },

    // Task priority
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },

    // Task category
    category: {
        type: String,
        default: 'Personal',
        trim: true
    },

    // Task deadline
    dueDate: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

const Todo = mongoose.model('Todo', todoSchema);

export default Todo;
