import {
  ListChecks,
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  CalendarDays,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Sidebar = () => {
  const navigate = useNavigate();

  // Navigation data

  const navLinks = [
    {
      id: 1,
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      id: 2,
      name: "My Tasks",
      path: "/tasks",
      icon: ListTodo,
    },
    {
      id: 3,
      name: "Completed",
      path: "/completed",
      icon: CheckCircle,
    },
    {
      id: 4,
      name: "Calendar",
      path: "/calendar",
      icon: CalendarDays,
    },
    {
      id: 5,
      name: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      id: 6,
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  // Logout functionality

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logout successful");
    navigate("/join-us", { replace: true });
  };

  // Active link styling

  const getLinkClass = ({ isActive }) => {
    if (isActive) {
      return "flex items-center gap-3 p-3 rounded-lg bg-indigo-600";
    }

    return "flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800";
  };

  return (
    <aside
      className="w-64 shrink-0 min-h-screen bg-slate-900
      text-white p-5 flex flex-col"
    >
      {/* Logo */}

      <div className="flex items-center gap-3 mb-12">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <ListChecks size={26} />
        </div>

        <h1 className="text-2xl font-bold">TaskFlow</h1>
      </div>

      <p className="text-xs text-slate-400 mb-4">WORKSPACE</p>

      {/* Navigation Links */}

      <nav className="space-y-3">
        {navLinks.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink key={item.id} to={item.path} className={getLinkClass}>
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}

      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-3
          p-3 text-red-400 hover:bg-slate-800
          rounded-lg cursor-pointer"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
