
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, ListTodo, Clock, CheckCircle2, Activity } from "lucide-react";

import api from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
    const location = useLocation();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const loadTasks = async () => {
        try {
            const response = await api.get("/tasks");
            setTasks(response.data.tasks);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    const saveTask = async (form) => {
        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask._id}`, form);
                toast.success("Task updated successfully");
            } else {
                await api.post("/tasks/add", form);
                toast.success("Task created successfully");
            }

            setIsModalOpen(false);
            setEditingTask(null);
            await loadTasks();

        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await api.delete(`/tasks/${id}`);
            toast.success("Task deleted");
            await loadTasks();
        } catch (error) {
            toast.error("Unable to delete task");
        }
    };

    const completeTask = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, {
                status: "Completed"
            });

            toast.success("Task completed!");
            await loadTasks();

        } catch (error) {
            toast.error("Unable to update task");
        }
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const openAddModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const pageType = {
        "/tasks": "All Tasks",
        "/today": "Today's Tasks",
        "/completed": "Completed Tasks",
        "/important": "Important Tasks"
    };

    const heading = pageType[location.pathname] || "My Dashboard";

    const stats = [
        {
            title: "Total Tasks",
            value: tasks.length,
            icon: ListTodo,
            color: "bg-indigo-100 text-indigo-600"
        },
        {
            title: "Pending",
            value: tasks.filter(t => t.status === "Pending").length,
            icon: Clock,
            color: "bg-amber-100 text-amber-600"
        },
        {
            title: "In Progress",
            value: tasks.filter(t => t.status === "In Progress").length,
            icon: Activity,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Completed",
            value: tasks.filter(t => t.status === "Completed").length,
            icon: CheckCircle2,
            color: "bg-green-100 text-green-600"
        }
    ];

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesSearch =
                task.title.toLowerCase().includes(search.toLowerCase());

            const matchesPriority =
                priorityFilter === "All" || task.priority === priorityFilter;

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const due = task.dueDate ? new Date(task.dueDate) : null;

            const matchesPage =
                location.pathname === "/completed"
                    ? task.status === "Completed"
                    : location.pathname === "/important"
                    ? task.priority === "High"
                    : location.pathname === "/today"
                    ? due && due >= today && due < new Date(today.getTime() + 86400000)
                    : true;

            return matchesSearch && matchesPriority && matchesPage;
        });
    }, [tasks, search, priorityFilter, location.pathname]);

    return (
        <div className="space-y-8">

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>
                    <p className="text-sm text-slate-500">
                        Your productivity workspace
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800 mt-1">
                        {heading}
                    </h1>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-200"
                >
                    <Plus size={20} />
                    Add New Task
                </button>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white border rounded-2xl p-5 flex items-center justify-between shadow-sm"
                        >
                            <div>
                                <p className="text-sm text-slate-500">
                                    {stat.title}
                                </p>

                                <h2 className="text-3xl font-bold mt-2">
                                    {stat.value}
                                </h2>
                            </div>

                            <div className={`p-4 rounded-xl ${stat.color}`}>
                                <Icon size={25} />
                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Search and Filter */}
            <div className="bg-white border rounded-2xl p-4 flex flex-col sm:flex-row gap-4">

                <div className="flex items-center border rounded-xl px-3 flex-1">
                    <Search size={19} className="text-slate-400" />

                    <input
                        type="text"
                        placeholder="Search your tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full p-3 outline-none"
                    />
                </div>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="border rounded-xl px-4 py-3"
                >
                    <option value="All">All Priorities</option>
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                </select>

            </div>

            {/* Task List */}
            <div>

                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-xl font-bold text-slate-800">
                        Your Tasks
                    </h2>

                    <span className="text-sm text-slate-500">
                        {filteredTasks.length} tasks
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-16 text-slate-500">
                        Loading tasks...
                    </div>
                ) : filteredTasks.length === 0 ? (
                    <div className="bg-white border rounded-2xl text-center py-16">
                        <ListTodo size={45} className="mx-auto text-slate-300 mb-4" />
                        <h3 className="font-semibold text-lg">No tasks found</h3>
                        <p className="text-slate-500 text-sm mt-2">
                            Add a new task or change your search filters.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {filteredTasks.map(task => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={openEditModal}
                                onDelete={deleteTask}
                                onComplete={completeTask}
                            />
                        ))}

                    </div>
                )}

            </div>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingTask(null);
                }}
                onSave={saveTask}
                editingTask={editingTask}
            />

        </div>
    );
};

export default Dashboard;
