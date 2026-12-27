import { useState } from "react";
import { X } from "lucide-react";
import api from "../Services/api.js";
import toast from "react-hot-toast";

const AddTask = ({ onClose, onTaskCreated }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    category: "Personal",
    dueDate: "",
  });

  // Handle input changes

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create task

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const taskData = {
        ...formData,
        title: formData.title.trim(),
        dueDate: formData.dueDate || null,
      };

      const response = await api.post("/api/todos", taskData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        toast.success("Task created successfully");

        onTaskCreated();
        onClose();
      } else {
        toast.error("Failed to create task");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500";

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50
      flex items-center justify-center p-4"
    >
      <div
        className="bg-white rounded-xl p-6
        w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}

        <div
          className="flex items-center
          justify-between mb-2"
        >
          <h2 className="text-2xl font-bold">Create New Task</h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="cursor-pointer text-slate-500"
          >
            <X size={24} />
          </button>
        </div>

        <p className="text-sm text-slate-500 mb-6">
          Organize your work by creating a new task.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}

          <div>
            <label className="block mb-2 font-medium">Task Title *</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className={inputClass}
              required
            />
          </div>

          {/* Description */}

          <div>
            <label className="block mb-2 font-medium">Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={3}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority */}

            <div>
              <label className="block mb-2 font-medium">Priority</label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Status */}

            <div>
              <label className="block mb-2 font-medium">Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Category */}

            <div>
              <label className="block mb-2 font-medium">Category</label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Due Date */}

            <div>
              <label className="block mb-2 font-medium">Due Date</label>

              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="border border-slate-300
                px-5 py-2.5 rounded-lg cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700
                text-white px-5 py-2.5 rounded-lg
                cursor-pointer disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
