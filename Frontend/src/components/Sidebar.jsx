
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ListTodo,
    CalendarDays,
    CheckCircle2,
    Star,
    LogOut,
    CheckSquare,
    X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Sidebar = ({ closeSidebar }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const links = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "All Tasks", path: "/tasks", icon: ListTodo },
        { name: "Today", path: "/today", icon: CalendarDays },
        { name: "Completed", path: "/completed", icon: CheckCircle2 },
        { name: "Important", path: "/important", icon: Star }
    ];

    const handleLogout = async () => {
        try {
            await logout();
            toast.success("Logged out successfully");
            navigate("/login");
        } catch {
            toast.error("Logout failed");
        }
    };

    return (
        <aside className="w-64 h-full bg-slate-950 text-white flex flex-col p-5">

            <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                        <CheckSquare size={23} />
                    </div>
                    <span className="text-xl font-bold">TaskFlow</span>
                </div>

                <button className="lg:hidden" onClick={closeSidebar}>
                    <X />
                </button>
            </div>

            <p className="text-xs text-slate-500 uppercase mb-4">
                Workspace
            </p>

            <nav className="space-y-2 flex-1">
                {links.map((link) => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={closeSidebar}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 rounded-xl transition ${
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={19} />
                            {link.name}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="border-t border-slate-800 pt-5">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="min-w-0">
                        <p className="font-medium truncate">
                            {user?.name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                            {user?.email}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 text-slate-400 hover:text-red-400 w-full p-2"
                >
                    <LogOut size={19} />
                    Logout
                </button>
            </div>

        </aside>
    );
};

export default Sidebar;
