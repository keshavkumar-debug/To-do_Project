
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex">

            {/* Desktop Sidebar */}
            <div className="hidden lg:block fixed inset-y-0 left-0 z-30">
                <Sidebar />
            </div>

            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setSidebarOpen(false)}
                    />

                    <div className="relative h-full w-64">
                        <Sidebar closeSidebar={() => setSidebarOpen(false)} />
                    </div>
                </div>
            )}

            <main className="flex-1 min-w-0 lg:ml-64">

                <header className="h-16 bg-white border-b flex items-center px-5 lg:hidden">
                    <button onClick={() => setSidebarOpen(true)}>
                        <Menu size={24} />
                    </button>
                    <span className="font-bold ml-4">TaskFlow</span>
                </header>

                <div className="p-5 md:p-8">
                    <Outlet />
                </div>

            </main>

        </div>
    );
};

export default DashboardLayout;
