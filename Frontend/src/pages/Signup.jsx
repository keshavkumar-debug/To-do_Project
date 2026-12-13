
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Lock, CheckSquare } from "lucide-react";
import toast from "react-hot-toast";

const Signup = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();

        if (password.length < 8) {
            return toast.error("Password must be at least 8 characters");
        }

        try {
            setLoading(true);

            await signup(name, email, password);

            toast.success("Account created successfully!");
            navigate("/dashboard");

        } catch (error) {
            toast.error(error.response?.data?.message || "Signup failed");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

                <div className="flex justify-center mb-5">
                    <div className="bg-indigo-600 p-3 rounded-xl">
                        <CheckSquare className="text-white" size={30} />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center">
                    Create Account
                </h1>

                <p className="text-center text-slate-500 mt-2 mb-8">
                    Start organizing your daily work
                </p>

                <form onSubmit={handleSignup} className="space-y-5">

                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Full Name
                        </label>

                        <div className="flex items-center border rounded-xl px-3">
                            <User size={18} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="Your name"
                                className="w-full p-3 outline-none"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Email Address
                        </label>

                        <div className="flex items-center border rounded-xl px-3">
                            <Mail size={18} className="text-slate-400" />
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full p-3 outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Password
                        </label>

                        <div className="flex items-center border rounded-xl px-3">
                            <Lock size={18} className="text-slate-400" />
                            <input
                                type="password"
                                placeholder="At least 8 characters"
                                className="w-full p-3 outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl font-semibold disabled:opacity-60"
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center mt-6 text-sm text-slate-500">
                    Already have an account?
                    <Link to="/login" className="text-indigo-600 font-semibold ml-1">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Signup;
