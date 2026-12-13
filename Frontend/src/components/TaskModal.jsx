
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyTask = {
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
};

const TaskModal = ({ isOpen, onClose, onSave, editingTask }) => {
    const [form, setForm] = useState(emptyTask);

    useEffect(() => {
        if (editingTask) {
            setForm({
                title: editingTask.title || "",
                description: editingTask.description || "",
                priority: editingTask.priority || "Medium",
                status: editingTask.status || "Pending",
                dueDate: editingTask.dueDate
                    ? new Date(editingTask.dueDate).toISOString().slice(0, 10)
                    : ""
            });
        } else {
            setForm(emptyTask);
        }
    }, [editingTask, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">
                        {editingTask ? "Edit Task" : "Create New Task"}
                    </h2>

                    <button onClick={onClose}>
                        <X />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Task Title
                        </label>

                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => setForm({
                                ...form,
                                title: e.target.value
                            })}
                            placeholder="Enter task title"
                            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Description
                        </label>

                        <textarea
                            rows="3"
                            value={form.description}
                            onChange={(e) => setForm({
                                ...form,
                                description: e.target.value
                            })}
                            placeholder="Describe your task..."
                            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Priority
                            </label>

                            <select
                                value={form.priority}
                                onChange={(e) => setForm({
                                    ...form,
                                    priority: e.target.value
                                })}
                                className="w-full border rounded-xl p-3"
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Status
                            </label>

                            <select
                                value={form.status}
                                onChange={(e) => setForm({
                                    ...form,
                                    status: e.target.value
                                })}
                                className="w-full border rounded-xl p-3"
                            >
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Completed</option>
                            </select>
                        </div>

                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Due Date
                        </label>

                        <input
                            type="date"
                            value={form.dueDate}
                            onChange={(e) => setForm({
                                ...form,
                                dueDate: e.target.value
                            })}
                            className="w-full border rounded-xl p-3"
                        />
                    </div>

                    <div className="flex gap-3 pt-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 border rounded-xl p-3 hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="flex-1 bg-indigo-600 text-white rounded-xl p-3 hover:bg-indigo-700"
                        >
                            {editingTask ? "Save Changes" : "Create Task"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default TaskModal;
