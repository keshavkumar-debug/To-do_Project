
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckSquare, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            await login(email, password);
            toast.success("Welcome back!");
            navigate("/dashboard");

        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

                <div className="flex justify-center mb-6">
                    <div className="bg-indigo-600 p-3 rounded-xl">
                        <CheckSquare className="text-white" size={30} />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center text-slate-800">
                    Welcome Back
                </h1>

                <p className="text-center text-slate-500 mt-2 mb-8">
                    Login to manage your daily tasks
                </p>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-medium text-sm">
                            Email Address
                        </label>

                        <div className="flex items-center border rounded-xl px-3">
                            <Mail size={18} className="text-slate-400" />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full p-3 outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-sm">
                            Password
                        </label>

                        <div className="flex items-center border rounded-xl px-3">
                            <Lock size={18} className="text-slate-400" />

                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="w-full p-3 outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl font-semibold flex justify-center items-center gap-2 disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                        <ArrowRight size={18} />
                    </button>

                </form>

                <p className="text-center mt-6 text-sm text-slate-500">
                    Don't have an account?
                    <Link to="/signup" className="text-indigo-600 font-semibold ml-1">
                        Sign up
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;
