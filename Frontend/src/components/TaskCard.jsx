import {
  CalendarDays,
  Folder,
  Trash2,
  Pencil,
  Flag
} from "lucide-react";

const TaskCard = ({ task, onDelete, onEdit }) => {

  let statusColor = "";
  let priorityColor = "";

  if (task.status === "Completed") {
    statusColor = "bg-green-100 text-green-700";
  } else if (task.status === "In Progress") {
    statusColor = "bg-blue-100 text-blue-700";
  } else {
    statusColor = "bg-amber-100 text-amber-700";
  }

  if (task.priority === "High") {
    priorityColor = "text-red-600";
  } else if (task.priority === "Medium") {
    priorityColor = "text-amber-600";
  } else {
    priorityColor = "text-green-600";
  }

  return (
    <div className="bg-white border border-slate-200
      rounded-xl p-5 shadow-sm hover:shadow-md
      transition-shadow duration-200">

      {/* Task Header */}

      <div className="flex flex-wrap items-center
        justify-between gap-3">

        <h2 className="text-lg font-semibold text-slate-900">
          {task.title}
        </h2>

        <div className="flex items-center gap-3">

          <span className={`text-xs font-medium px-3 py-1.5
            rounded-full ${statusColor}`}>
            {task.status}
          </span>

          <button
            onClick={() => onEdit(task)}
            className="text-indigo-600 hover:bg-indigo-100
              p-2 rounded-lg cursor-pointer"
            title="Edit Task"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(task)}
            className="text-red-500 hover:bg-red-100
              p-2 rounded-lg cursor-pointer"
            title="Delete Task"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>

      {/* Description */}

      <p className="text-sm text-slate-500 mt-3
        leading-relaxed">
        {task.description || "No description provided"}
      </p>

      {/* Task Details */}

      <div className="flex flex-wrap items-center
        gap-6 mt-5 pt-4 border-t border-slate-100 text-sm">

        <span className={`flex items-center gap-2
          font-medium ${priorityColor}`}>
          <Flag size={16} />
          {task.priority} Priority
        </span>

        <span className="flex items-center gap-2 text-slate-500">
          <Folder size={16} />
          {task.category}
        </span>

        <span className="flex items-center gap-2 text-slate-500">
          <CalendarDays size={16} />

          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString("en-IN")
            : "No due date"}

        </span>

      </div>

    </div>
  );
};

export default TaskCard;