import { useState, useEffect } from "react";
import { Plus, ClipboardList } from "lucide-react";
import toast from "react-hot-toast";
import DeleteTask from "../components/DeleteTask";
import EditTask from "../components/EditTask";

import DashboardLayout from "../layouts/DashboardLayout";
import TaskCard from "../components/TaskCard";
import AddTask from "../components/AddTask";
import api from "../Services/api.js";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [showAddTask, setShowAddTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch all tasks

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const token = localStorage.getItem("token");

      const response = await api.get("/api/todos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success && Array.isArray(response.data.todos)) {
        setTasks(response.data.todos);
      } else {
        setErrorMessage("Failed to fetch tasks");
        toast.error("Failed to fetch tasks");
      }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch tasks";

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Open delete task modal

  const openDeleteTask = (task) => {
    setSelectedTask(task);
  };

  const closeDeleteTask = () => {
    setSelectedTask(null);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  //Edit Task

  const openEditTask = (task) => {
    setEditingTask(task);
  };

  const closeEditTask = () => {
    setEditingTask(null);
  };

  // Open modal

  const openAddTask = () => {
    setShowAddTask(true);
  };

  // Close modal

  const closeAddTask = () => {
    setShowAddTask(false);
  };

  return (
    <DashboardLayout>
      {/* Page Header */}

      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>

          <p className="text-slate-500 mt-2">
            Manage and organize your daily tasks.
          </p>
        </div>

        <button
          onClick={openAddTask}
          className="flex items-center gap-2 bg-indigo-600
            hover:bg-indigo-700 text-white px-5 py-3
            rounded-lg cursor-pointer"
        >
          <Plus size={20} />
          Add Task
        </button>
      </div>

      {/* Loading */}

      {loading && <p className="mt-8 text-slate-500">Loading tasks...</p>}

      {/* Error */}

      {errorMessage && <p className="mt-8 text-red-600">{errorMessage}</p>}

      {/* Empty State */}

      {!loading && !errorMessage && tasks.length === 0 && (
        <div
          className="bg-white border border-slate-200
          rounded-xl mt-8 p-12 text-center"
        >
          <ClipboardList size={48} className="mx-auto text-slate-400" />

          <h2 className="text-xl font-semibold mt-4">No tasks found</h2>

          <p className="text-slate-500 mt-2">
            Create your first task to get started.
          </p>

          <button
            onClick={openAddTask}
            className="bg-indigo-600 text-white
              px-5 py-3 rounded-lg mt-5 cursor-pointer"
          >
            Create Task
          </button>
        </div>
      )}

      {/* Display Tasks */}

      {!loading && !errorMessage && tasks.length > 0 && (
        <div
          className="grid grid-cols-1 lg:grid-cols-2
          gap-5 mt-8"
        >
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={openDeleteTask}
              onEdit={openEditTask}
            />
          ))}
        </div>
      )}

      {/* Add Task Modal */}

      {showAddTask && (
        <AddTask onClose={closeAddTask} onTaskCreated={fetchTasks} />
      )}
      {selectedTask && (
        <DeleteTask
          task={selectedTask}
          onClose={closeDeleteTask}
          onTaskDeleted={fetchTasks}
        />
      )}
      {editingTask && (
        <EditTask
          task={editingTask}
          onClose={closeEditTask}
          onTaskUpdated={fetchTasks}
        />
      )}
    </DashboardLayout>
  );
};

export default MyTasks;
