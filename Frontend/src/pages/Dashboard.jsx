import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatsCard from "../components/StatsCard";
import api from "../Services/api.js";
import toast from "react-hot-toast";
import AddTask from "../components/AddTask.jsx";
import { Plus } from "lucide-react";

import {
  ListTodo,
  CheckCircle,
  Clock,
  Loader,
  CalendarDays,
  CalendarClock,
} from "lucide-react";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [showAddTask, setShowAddTask] = useState(false);

  const openAddTask = () => {
    setShowAddTask(true);
  };

  const closeAddTask = () => {
    setShowAddTask(false);
  };
  // Fetch tasks from backend

  const fetchTasks = async () => {
    try {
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

  // Fetch tasks when dashboard opens

  useEffect(() => {
    fetchTasks();
  }, []);

  // Calculate statistics

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  // Today's date

  const today = new Date();

  // Today's tasks

  const todaysTasks = tasks.filter((task) => {
    if (!task.dueDate) {
      return false;
    }

    const dueDate = new Date(task.dueDate);

    return dueDate.toDateString() === today.toDateString();
  }).length;

  // Upcoming deadlines

  const upcomingDeadlines = tasks.filter((task) => {
    if (!task.dueDate || task.status === "Completed") {
      return false;
    }

    const dueDate = new Date(task.dueDate);

    return dueDate > today && dueDate.toDateString() !== today.toDateString();
  }).length;

  // Statistics data

  const stats = [
    {
      id: 1,
      title: "Total Tasks",
      count: totalTasks,
      icon: ListTodo,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      id: 2,
      title: "Completed",
      count: completedTasks,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      id: 3,
      title: "Pending",
      count: pendingTasks,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      id: 4,
      title: "In Progress",
      count: inProgressTasks,
      icon: Loader,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 5,
      title: "Today's Tasks",
      count: todaysTasks,
      icon: CalendarDays,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 6,
      title: "Upcoming Deadlines",
      count: upcomingDeadlines,
      icon: CalendarClock,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <DashboardLayout>
      <div
        className="flex flex-wrap items-center
  justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back! 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Here's what's happening with your tasks today.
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

      {/* Loading message */}

      {loading && <p className="mt-8 text-slate-500">Loading tasks...</p>}

      {/* Error message */}

      {errorMessage && <p className="mt-8 text-red-600">{errorMessage}</p>}

      {/* Statistics Cards */}

      {!loading && !errorMessage && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          xl:grid-cols-3 gap-5 mt-8"
        >
          {stats.map((item) => (
            <StatsCard
              key={item.id}
              title={item.title}
              count={item.count}
              icon={item.icon}
              color={item.color}
            />
          ))}
        </div>
      )}
      {showAddTask && (
        <AddTask onClose={closeAddTask} onTaskCreated={fetchTasks} />
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
