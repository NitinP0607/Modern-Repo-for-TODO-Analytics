import { Bell, User } from "lucide-react";
import { useLocation } from "react-router-dom";

const Navbar = () => {

  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/tasks": "My Tasks",
    "/completed": "Completed Tasks",
    "/calendar": "Calendar",
    "/profile": "My Profile",
    "/settings": "Settings"
  };

  const title = pageTitles[location.pathname] || "TaskFlow";

  return (
    <header className="bg-white border-b border-slate-200
      px-6 py-4 flex items-center justify-between">

      <h2 className="text-xl font-semibold text-slate-800">
        {title}
      </h2>

      <div className="flex items-center gap-5">

        <button className="text-slate-600 cursor-pointer">
          <Bell size={23} />
        </button>

        <div className="bg-indigo-100 text-indigo-600
          p-2 rounded-full">
          <User size={22} />
        </div>

      </div>

    </header>
  );
};

export default Navbar;