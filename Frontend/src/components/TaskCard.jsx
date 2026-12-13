
import { CalendarDays, Pencil, Trash2, CheckCircle2 } from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {

    const priorityColors = {
        High: "bg-red-100 text-red-600",
        Medium: "bg-amber-100 text-amber-700",
        Low: "bg-green-100 text-green-700"
    };

    const statusColors = {
        Pending: "bg-slate-100 text-slate-600",
        "In Progress": "bg-blue-100 text-blue-700",
        Completed: "bg-green-100 text-green-700"
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition">

            <div className="flex justify-between items-start gap-3">

                <div className="min-w-0">
                    <h3 className={`font-semibold text-lg break-words ${
                        task.status === "Completed"
                            ? "line-through text-slate-400"
                            : "text-slate-800"
                    }`}>
                        {task.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 break-words">
                        {task.description || "No description"}
                    </p>
                </div>

                <span className={`text-xs px-3 py-1 rounded-full ${priorityColors[task.priority]}`}>
                    {task.priority}
                </span>

            </div>

            <div className="flex items-center justify-between mt-6 flex-wrap gap-3">

                <div className="flex gap-2 items-center text-xs text-slate-500">
                    <CalendarDays size={15} />
                    {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "No deadline"}
                </div>

                <span className={`text-xs px-3 py-1 rounded-full ${statusColors[task.status]}`}>
                    {task.status}
                </span>

            </div>

            <div className="flex justify-end gap-2 mt-5 border-t pt-4">

                {task.status !== "Completed" && (
                    <button
                        onClick={() => onComplete(task)}
                        title="Mark completed"
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                    >
                        <CheckCircle2 size={18} />
                    </button>
                )}

                <button
                    onClick={() => onEdit(task)}
                    title="Edit task"
                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                >
                    <Pencil size={18} />
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    title="Delete task"
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                    <Trash2 size={18} />
                </button>

            </div>

        </div>
    );
};

export default TaskCard;
