import { useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../Services/api.js";

const DeleteTask = ({ task, onClose, onTaskDeleted }) => {

  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await api.delete(
        `/api/todos/${task._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {

        toast.success("Task deleted successfully");

        onTaskDeleted();
        onClose();

      } else {
        toast.error("Failed to delete task");
      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to delete task"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50
      flex items-center justify-center p-4">

      <div className="bg-white rounded-xl p-6
        w-full max-w-md">

        <div className="bg-red-100 text-red-600
          w-12 h-12 rounded-full flex items-center
          justify-center mb-4">

          <Trash2 size={24} />

        </div>

        <h2 className="text-2xl font-bold text-slate-900">
          Delete Task?
        </h2>

        <p className="text-slate-500 mt-3">
          Are you sure you want to delete
          <strong> "{task.title}"</strong>?
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            disabled={loading}
            className="border border-slate-300
              px-5 py-2 rounded-lg cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700
              text-white px-5 py-2 rounded-lg
              cursor-pointer disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete Task"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default DeleteTask;