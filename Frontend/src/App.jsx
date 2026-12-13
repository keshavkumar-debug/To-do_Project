import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();

    return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Routes>

            <Route
                path="/"
                element={
                    <Navigate to={user ? "/dashboard" : "/login"} replace />
                }
            />

            <Route
                path="/login"
                element={user ? <Navigate to="/dashboard" /> : <Login />}
            />

            <Route
                path="/signup"
                element={user ? <Navigate to="/dashboard" /> : <Signup />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tasks" element={<Dashboard />} />
                <Route path="/today" element={<Dashboard />} />
                <Route path="/completed" element={<Dashboard />} />
                <Route path="/important" element={<Dashboard />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;